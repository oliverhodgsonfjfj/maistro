'use client';

import { useState } from 'react';
import { ThumbsUp, Eye } from 'lucide-react';
import { groups, communityPosts } from '@/lib/mock-data';

export default function CommunityPage() {
  const [liked, setLiked] = useState<Record<string, boolean>>(
    Object.fromEntries(communityPosts.map((p) => [p.id, p.liked]))
  );

  return (
    <div className="flex gap-6">
      {/* Left column — Groups */}
      <aside className="w-[280px] shrink-0">
        <div className="card p-4">
          <h3 className="mb-3 text-md font-semibold text-text-primary">Your Groups</h3>
          <div className="space-y-1">
            {groups.map((g) => (
              <button
                key={g.id}
                className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-surface-muted"
              >
                <span className="text-lg">{g.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary">{g.name}</p>
                  <p className="text-xs text-text-muted">{g.posts} posts</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex-1 space-y-4">
        {/* Create post input */}
        <div className="card flex items-center gap-3 p-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-medium text-white">
            OH
          </div>
          <input
            type="text"
            placeholder="Share what's on your mind..."
            className="flex-1 rounded-lg border border-border bg-surface-input px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:border-border-focus focus:outline-none"
          />
          <button className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
            Create post
          </button>
        </div>

        {/* Feed */}
        {communityPosts.map((post) => (
          <div key={post.id} className="card overflow-hidden">
            <div className="h-40 w-full bg-brand-100" />
            <div className="p-4">
              <h3 className="text-md font-semibold text-text-primary">{post.title}</h3>
              <p className="mt-1 text-sm text-text-secondary line-clamp-2">{post.description}</p>
              <div className="mt-3 flex items-center gap-4">
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <Eye size={14} />
                  {post.views.toLocaleString()}
                </span>
                <span className="flex items-center gap-1 text-xs text-text-muted">
                  <ThumbsUp size={14} />
                  {post.likes.toLocaleString()}
                </span>
                <button
                  onClick={() => setLiked((prev) => ({ ...prev, [post.id]: !prev[post.id] }))}
                  className={`ml-auto flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    liked[post.id]
                      ? 'bg-brand-600 text-white'
                      : 'bg-surface-muted text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  <ThumbsUp size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
