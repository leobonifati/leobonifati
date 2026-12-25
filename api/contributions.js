
export default async function handler(req, res) {

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const token = process.env.GITHUB_TOKEN;
  const username =
    process.env.GITHUB_USERNAME || "leobonifati";

  if (!token) {
    return res.status(500).json({
      error: "GITHUB_TOKEN is not configured"
    });
  }

  const to = new Date();
  const from = new Date(to);
  from.setUTCDate(from.getUTCDate() - 364);
  from.setUTCHours(0, 0, 0, 0);

  const query = `
    query($login: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $login) {
        login
        name
        avatarUrl
        url
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                weekday
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  try {

    const response = await fetch(
      "https://api.github.com/graphql",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
          "User-Agent": "leobonifati-portfolio"
        },
        body: JSON.stringify({
          query,
          variables: {
            login: username,
            from: from.toISOString(),
            to: to.toISOString()
          }
        })
      }
    );

    const result = await response.json();

    if (!response.ok || result.errors?.length) {

      console.error(
        "GitHub API error:",
        response.status,
        result.errors?.map(e => e.message)
      );

      return res.status(502).json({
        error: "GitHub API request failed. Check token permissions."
      });

    }

    const user = result.data?.user;

    if (!user) {
      return res.status(404).json({
        error: "GitHub user not found"
      });
    }

    const calendar =
      user.contributionsCollection.contributionCalendar;

    const days = calendar.weeks
      .flatMap(week => week.contributionDays)
      .sort((a, b) => a.date.localeCompare(b.date));

    let longestStreak = 0;
    let streak = 0;
    let busiestDay = 0;

    for (const day of days) {

      streak = day.contributionCount > 0
        ? streak + 1
        : 0;

      longestStreak = Math.max(
        longestStreak, streak
      );

      busiestDay = Math.max(
        busiestDay, day.contributionCount
      );

    }

    let currentStreak = 0;

    for (let i = days.length - 1; i >= 0; i--) {

      if (days[i].contributionCount === 0) {

        // Today may not have contributions yet.
        if (i === days.length - 1) continue;

        break;
      }

      currentStreak++;

    }

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );

    return res.status(200).json({
      username: user.login,
      name: user.name,
      avatarUrl: user.avatarUrl,
      profileUrl: user.url,
      totalContributions: calendar.totalContributions,
      busiestDay,
      longestStreak,
      currentStreak,
      weeks: calendar.weeks,
      updatedAt: new Date().toISOString()
    });

  } catch (error) {

    console.error("Contribution request failed:", error.message);

    return res.status(500).json({
      error: "Unable to retrieve GitHub contributions"
    });

  }

}

