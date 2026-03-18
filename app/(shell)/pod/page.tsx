'use client';

import { StatCard } from '@/components/ui/StatCard';
import { stats, sparklineData, posts } from '@/lib/mock-data';

export default function PodPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Recommended Posts */}
      <section data-tour="pod-recommended">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Recommended Posts</h2>
        <div className="grid grid-cols-4 gap-4">
          {posts.slice(0, 4).map((post) => (
            <div key={post.id} className="card flex flex-col overflow-hidden">
              <div className="aspect-video w-full bg-brand-100" />
              <div className="flex flex-col gap-3 p-3">
                <p className="text-sm text-text-primary line-clamp-2">{post.text}</p>
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-[10px] font-medium text-white">
                    OH
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-primary">Ollie Hodgson</p>
                    <p className="text-[10px] text-text-muted">SEO Consultant</p>
                  </div>
                </div>
                <textarea
                  placeholder="Leave a comment..."
                  className="h-16 w-full resize-none rounded-lg border border-border bg-surface-input p-2 text-xs text-text-primary placeholder:text-text-muted focus:border-border-focus focus:outline-none"
                />
                <button className="self-end rounded-md bg-brand-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-700">
                  Comment
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Stats</h2>
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Comments" metric={stats.comments} sparklineData={sparklineData[0]} highlightColor="blue" />
          <StatCard label="Credits Earned" metric={stats.creditsEarned} sparklineData={sparklineData[1]} />
          <StatCard label="Reactions" metric={stats.reactions} sparklineData={sparklineData[2]} />
          <StatCard label="Profile Views" metric={stats.profileViews} sparklineData={sparklineData[3]} />
        </div>
      </section>
    </div>
  );
}
