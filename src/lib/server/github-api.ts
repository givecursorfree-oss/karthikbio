const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

export async function fetchGitHubStats() {
  if (!GITHUB_TOKEN) {
    throw new Error('GitHub Token not found');
  }

  const query = `
    query {
      viewer {
        login
        followers {
          totalCount
        }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          totalCount
          nodes {
            name
            stargazerCount
            forkCount
          }
        }
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalPullRequestReviewContributions
          totalIssueContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
    `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  const json = await res.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  const data = json.data.viewer;
  const username = data.login;
  const repos = data.repositories.nodes;

  const totalStars = repos.reduce((acc: number, repo: { stargazerCount: number }) => acc + repo.stargazerCount, 0);
  const totalForks = repos.reduce((acc: number, repo: { forkCount: number }) => acc + repo.forkCount, 0);

  const contributions = data.contributionsCollection;
  const totalCommits = contributions.totalCommitContributions;
  const totalPRs = contributions.totalPullRequestContributions;
  const totalContributions = contributions.contributionCalendar.totalContributions;

  const weeks = contributions.contributionCalendar.weeks;
  const flatDays = weeks.flatMap((w: { contributionDays: Array<{ contributionCount: number; date: string }> }) => w.contributionDays);

  const today = new Date();
  const oneWeekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const thisWeekContributions = flatDays
    .filter((d: { date: string }) => new Date(d.date) >= oneWeekAgo)
    .reduce((acc: number, d: { contributionCount: number }) => acc + d.contributionCount, 0);

  const bestDay = flatDays.reduce((max: number, d: { contributionCount: number }) => Math.max(max, d.contributionCount), 0);

  let recentActivity: Array<Record<string, unknown>> = [];
  try {
    const eventsRes = await fetch(`https://api.github.com/users/${username}/events?per_page=20`, {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      next: { revalidate: 3600 },
    });

    if (eventsRes.ok) {
      const events = await eventsRes.json();
      recentActivity = events
        .filter((e: { type: string }) => e.type === 'PushEvent' || e.type === 'PullRequestEvent')
        .slice(0, 6)
        .map((e: {
          type: string;
          repo: { name: string };
          payload: {
            ref?: string;
            commits?: Array<{ message?: string }>;
            pull_request?: { title: string; merged: boolean; html_url: string };
            action?: string;
          };
          created_at: string;
        }) => {
          if (e.type === 'PushEvent') {
            return {
              type: 'push',
              repo: e.repo.name,
              branch: e.payload.ref?.replace('refs/heads/', '') ?? '',
              message: e.payload.commits?.[0]?.message || 'No commit message',
              date: e.created_at,
            };
          }
          if (e.type === 'PullRequestEvent') {
            return {
              type: 'pr',
              repo: e.repo.name,
              title: e.payload.pull_request?.title,
              status: e.payload.action,
              merged: e.payload.pull_request?.merged,
              date: e.created_at,
              url: e.payload.pull_request?.html_url,
            };
          }
          return null;
        })
        .filter(Boolean);
    }
  } catch (eventError) {
    console.error('Failed to fetch events:', eventError);
  }

  return {
    username,
    totalStars,
    totalForks,
    totalCommits,
    totalPRs,
    totalContributions,
    thisWeek: thisWeekContributions,
    bestDay,
    followers: data.followers.totalCount,
    recentActivity,
  };
}

export async function fetchGitHubLanguages() {
  if (!GITHUB_TOKEN) {
    throw new Error('GitHub Token not found');
  }

  const query = `
    query {
      viewer {
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: {field: UPDATED_AT, direction: DESC}) {
          nodes {
            name
            languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
              edges {
                size
                node {
                  name
                  color
                }
              }
            }
          }
        }
      }
    }
    `;

  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  });

  const json = await res.json();

  if (json.errors) {
    throw new Error(json.errors[0].message);
  }

  const repos = json.data.viewer.repositories.nodes;
  const languageStats: Record<string, { size: number; color: string }> = {};
  let totalSize = 0;

  repos.forEach((repo: {
    languages: {
      edges: Array<{ size: number; node: { name: string; color: string } }>;
    };
  }) => {
    repo.languages.edges?.forEach((edge) => {
      const { size, node } = edge;
      const { name, color } = node;

      if (!languageStats[name]) {
        languageStats[name] = { size: 0, color };
      }
      languageStats[name].size += size;
      totalSize += size;
    });
  });

  return Object.entries(languageStats)
    .map(([name, { size, color }]) => ({
      name,
      size,
      color,
      percent: totalSize > 0 ? (size / totalSize) * 100 : 0,
    }))
    .sort((a, b) => b.size - a.size)
    .slice(0, 6)
    .map((lang) => ({
      ...lang,
      percent: Math.round(lang.percent * 100) / 100,
    }));
}
