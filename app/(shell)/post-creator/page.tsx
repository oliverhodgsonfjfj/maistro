'use client';

import { useState } from 'react';
import { PostCard } from '@/components/ui/PostCard';
import { StatCard } from '@/components/ui/StatCard';
import { posts, stats, sparklineData } from '@/lib/mock-data';

export default function PostCreatorPage() {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const handleEdit = (id: string) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      setSelectedPost(id);
      setEditContent(post.text);
    }
  };

  return (
    <div className="flex gap-6">
      {/* Main content */}
      <div className="flex-1 space-y-8">
        {/* Upcoming Posts */}
        <section data-tour="post-upcoming">
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Upcoming Posts</h2>
          <div className="grid grid-cols-4 gap-4">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                text={post.text}
                status={post.status}
                actions={[
                  { label: 'Edit', onClick: () => handleEdit(post.id) },
                  { label: 'Schedule', onClick: () => {} },
                  { label: 'Delete', onClick: () => {} },
                ]}
              />
            ))}
          </div>
        </section>

        {/* Recent Posts */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Recent Posts</h2>
          <div className="card divide-y divide-border">
            {posts.slice(0, 4).map((post) => (
              <div key={post.id} className="flex items-center gap-3 p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-medium text-brand-600">
                  OH
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary">Ollie Hodgson</span>
                    <span className="text-xs text-text-muted">@olliehodgson</span>
                    <span className="text-xs text-text-muted">2h ago</span>
                  </div>
                  <p className="truncate text-sm text-text-secondary">{post.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Engagement */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-text-primary">Engagement</h2>
          <div className="grid grid-cols-4 gap-4">
            <StatCard label="Followers" metric={stats.followers} sparklineData={sparklineData[0]} highlightColor="blue" />
            <StatCard label="Impressions" metric={stats.impressions} sparklineData={sparklineData[1]} />
            <StatCard label="Reactions" metric={stats.reactions} sparklineData={sparklineData[2]} />
            <StatCard label="Profile Views" metric={stats.profileViews} sparklineData={sparklineData[3]} />
          </div>
        </section>
      </div>

      {/* Edit panel */}
      {selectedPost && (
        <aside className="w-[280px] shrink-0">
          <div className="card sticky top-20 p-4">
            <h3 className="mb-3 text-md font-semibold text-text-primary">Edit Post</h3>
            <textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className="mb-3 h-40 w-full resize-none rounded-lg border border-border bg-surface-input p-3 text-sm text-text-primary focus:border-border-focus focus:outline-none"
            />
            <div className="flex gap-2">
              <button className="flex-1 rounded-lg border border-border px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-muted">
                Save Draft
              </button>
              <button className="flex-1 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
                Publish
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
