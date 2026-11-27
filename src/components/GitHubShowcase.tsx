import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, GitFork, Github, RefreshCw, Star } from 'lucide-react';
import { profileConfig } from '../data/portfolioData';
import { GlowingEffect } from './ui/glowing-effect';

interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export function GitHubShowcase() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchGitHubData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${profileConfig.githubUsername}`),
        fetch(
          `https://api.github.com/users/${profileConfig.githubUsername}/repos?sort=updated&per_page=6`
        ),
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error('GitHub public API rate limit reached or unavailable.');
      }

      const profileJson: GitHubProfile = await profileRes.json();
      const reposJson: GitHubRepo[] = await reposRes.json();

      setProfile(profileJson);
      setRepos(reposJson.slice(0, 6));
    } catch {
      setError('Unable to load live repository metadata right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  return (
    <section id="github" className="py-20 sm:py-24 border-b border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-cyan-400 mb-3">Open Source & Repositories</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-100"
              style={{ textWrap: 'balance' }}
            >
              GitHub Activity & Codebases
            </h2>
          </div>

          <a
            href={profileConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#06080C] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Github className="w-4 h-4" aria-hidden="true" />
            <span>github.com/{profileConfig.githubUsername}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Profile Summary Bar (only shown when real GitHub API data loads) */}
        {profile && !loading && !error && (
          <div className="mb-8 p-5 rounded-xl bg-[#0B0F16] border border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                <Github className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-base font-medium text-slate-100">
                  {profile.name || profile.login}
                </p>
                <p className="text-xs text-slate-400">
                  {profile.bio || 'Public GitHub profile & repositories'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-xs">
              <div>
                <span className="text-slate-500 block">Public Repos</span>
                <span className="font-mono text-sm font-medium text-slate-100 tabular-nums">
                  {profile.public_repos}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Followers</span>
                <span className="font-mono text-sm font-medium text-slate-100 tabular-nums">
                  {profile.followers}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Following</span>
                <span className="font-mono text-sm font-medium text-slate-100 tabular-nums">
                  {profile.following}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#0B0F16] border border-white/[0.07] animate-pulse space-y-3"
              >
                <div className="h-4 w-1/2 bg-white/[0.06] rounded" />
                <div className="h-3 w-full bg-white/[0.04] rounded" />
                <div className="h-3 w-2/3 bg-white/[0.04] rounded" />
                <div className="pt-3 flex gap-3">
                  <div className="h-3 w-16 bg-white/[0.05] rounded" />
                  <div className="h-3 w-12 bg-white/[0.05] rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Honest Error / Fallback State (Zero fabricated stats) */}
        {!loading && error && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0B0F16] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-lg font-medium text-slate-100 mb-1.5">
                View Public Repositories on GitHub
              </h3>
              <p className="text-sm text-slate-400 max-w-xl">
                {error} Explore verified repositories including DisasterMesh directly on GitHub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={fetchGitHubData}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-slate-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
              <a
                href="https://github.com/ShreyasKhabale/DisasterMesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#06080C] bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors"
              >
                <span>Open DisasterMesh Repo</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Live Repositories Grid */}
        {!loading && !error && repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-5 rounded-xl bg-[#0B0F16] border border-white/[0.08] hover:border-cyan-400/35 flex flex-col justify-between transition-colors"
              >
                <GlowingEffect proximity={48} inactiveZone={0.45} spread={26} borderWidth={1} />
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderGit2 className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                      <h3 className="font-display text-base font-medium text-slate-100 group-hover:text-cyan-300 transition-colors truncate">
                        {repo.name}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2 mb-4">
                    {repo.description || 'Repository hosted on GitHub.'}
                  </p>
                </div>

                <div className="relative z-10 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3 text-xs text-slate-400">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="font-medium text-slate-300">{repo.language}</span>
                    )}
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <GitFork className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                    {new Date(repo.updated_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {/* Empty public repo state */}
        {!loading && !error && repos.length === 0 && (
          <div className="p-6 rounded-xl bg-[#0B0F16] border border-white/[0.08] text-sm text-slate-400">
            No public repositories returned yet. Visit{' '}
            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline"
            >
              github.com/{profileConfig.githubUsername}
            </a>{' '}
            directly.
          </div>
        )}
      </div>
    </section>
  );
}
