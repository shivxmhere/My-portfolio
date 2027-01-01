export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "shivxmhere-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/shivxmhere", { headers }),
      fetch("https://api.github.com/users/shivxmhere/repos?per_page=100&sort=updated", { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return res.status(502).json({ available: false, error: "GitHub API unavailable" });
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    const ownRepos = Array.isArray(repos) ? repos.filter((r: any) => !r.fork) : [];
    const totalStars = ownRepos.reduce((sum: number, r: any) => sum + (r.stargazers_count || 0), 0);
    const langCounts: Record<string, number> = {};
    for (const r of ownRepos) {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      }
    }

    const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
    const topLanguages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / totalLangRepos) * 100),
      }));

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({
      available: true,
      publicRepos: user.public_repos ?? ownRepos.length,
      followers: user.followers ?? 0,
      totalStars,
      topLanguages,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return res.status(502).json({ available: false, error: "Failed to fetch GitHub activity" });
  }
}
