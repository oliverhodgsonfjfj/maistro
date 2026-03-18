interface ThreadMessage {
  direction: 'in' | 'out';
  text: string;
  time: string;
}

interface MessageThreadProps {
  thread: ThreadMessage[];
  leadName: string;
  postSnippet?: string | null;
}

export function MessageThread({ thread, leadName, postSnippet }: MessageThreadProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      {postSnippet && (
        <div className="mb-4 rounded-lg border border-border bg-[#F9FAFB] p-3">
          <p className="mb-1 text-xs text-text-muted">Your post · 3 days ago</p>
          <p className="text-sm text-text-secondary">&ldquo;{postSnippet}&rdquo;</p>
        </div>
      )}

      <div className="space-y-4">
        {thread.map((msg, i) => (
          <div key={i} className={`flex ${msg.direction === 'out' ? 'justify-end' : 'justify-start'}`}>
            <div className="max-w-[80%]">
              <p className={`mb-1 text-xs text-text-muted ${msg.direction === 'out' ? 'text-right' : 'text-left'}`}>
                {msg.direction === 'out' ? 'You' : leadName} · {msg.time}
              </p>
              <div
                className={`rounded-xl px-4 py-2.5 text-sm ${
                  msg.direction === 'out'
                    ? 'rounded-br-sm bg-[#EFF6FF] text-text-primary'
                    : 'rounded-bl-sm bg-[#F3F4F6] text-text-primary'
                }`}
              >
                {msg.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
