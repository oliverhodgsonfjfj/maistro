'use client';

import { PostCard } from '@/components/ui/PostCard';
import { StatCard } from '@/components/ui/StatCard';
import { posts, stats, sparklineData } from '@/lib/mock-data';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Recent Posts */}
      <section>
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Recent Posts</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {posts.slice(0, 5).map((post) => (
            <div key={post.id} className="w-40 shrink-0">
              <PostCard text={post.text} status={post.status} compact />
            </div>
          ))}
        </div>
      </section>

      {/* Engagement */}
      <section data-tour="dashboard-overview">
        <h2 className="mb-4 text-lg font-semibold text-text-primary">Engagement</h2>
        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Followers"
            metric={stats.followers}
            sparklineData={sparklineData[0]}
            highlightColor="blue"
          />
          <StatCard
            label="Impressions"
            metric={stats.impressions}
            sparklineData={sparklineData[1]}
          />
          <StatCard
            label="Reactions"
            metric={stats.reactions}
            sparklineData={sparklineData[2]}
          />
          <StatCard
            label="Profile Views"
            metric={stats.profileViews}
            sparklineData={sparklineData[3]}
          />
        </div>
      </section>
    </div>
  );
}
