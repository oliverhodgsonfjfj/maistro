import { MessageSquare } from 'lucide-react';
import { LeadInfoBar } from './LeadInfoBar';
import { MessageThread } from './MessageThread';
import { ReplyPanel } from './ReplyPanel';
import { ActionsBar } from './ActionsBar';
import type { TagKey } from './TagBadge';

interface Message {
  id: string;
  type: 'message' | 'comment' | 'followup';
  from: {
    name: string;
    title: string;
    company: string;
    avatar: string;
    linkedin: string;
    email: string;
    website: string;
  };
  tag: TagKey;
  aiSentiment: string;
  followUp: boolean;
  followUpDate: string | null;
  campaign: string;
  postSnippet?: string | null;
  thread: { direction: 'in' | 'out'; text: string; time: string }[];
}

interface DetailPanelProps {
  message: Message | null;
  stage: 1 | 2 | 3;
  onTagChange: (id: string, tag: TagKey) => void;
  onFollowUpChange: (id: string, val: boolean) => void;
  onAccept: () => void;
  onPrev: () => void;
  onNext: () => void;
  onArchive: () => void;
}

export function DetailPanel({ message, stage, onTagChange, onFollowUpChange, onAccept, onPrev, onNext, onArchive }: DetailPanelProps) {
  if (!message) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <MessageSquare size={40} className="mb-3 text-text-muted" />
        <p className="text-sm font-medium text-text-secondary">Select a conversation</p>
        <p className="text-xs text-text-muted">Choose a message from the inbox to view the full conversation</p>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <LeadInfoBar
        from={message.from}
        campaign={message.campaign}
      />
      <MessageThread
        thread={message.thread}
        leadName={message.from.name}
        postSnippet={message.postSnippet}
      />
      <ReplyPanel
        stage={stage}
        aiSentiment={message.aiSentiment}
        onAccept={onAccept}
      />
      <ActionsBar
        followUp={message.followUp}
        tag={message.tag}
        onFollowUpChange={(val) => onFollowUpChange(message.id, val)}
        onTagChange={(tag) => onTagChange(message.id, tag)}
        onPrev={onPrev}
        onNext={onNext}
        onArchive={onArchive}
      />
    </div>
  );
}
