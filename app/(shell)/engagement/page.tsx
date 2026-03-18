'use client';

import { useState, useCallback } from 'react';
import { StageIndicator } from '@/components/engagement/StageIndicator';
import { InboxList, type FilterType, type TypeFilter } from '@/components/engagement/InboxList';
import { DetailPanel } from '@/components/engagement/DetailPanel';
import { engagementMessages, engagementStats } from '@/lib/mock-data';
import type { TagKey } from '@/components/engagement/TagBadge';

export default function EngagementPage() {
  const [selectedId, setSelectedId] = useState<string | null>('1');
  const [currentStage, setCurrentStage] = useState<1 | 2 | 3>(2);
  const [messages, setMessages] = useState(engagementMessages);
  const [filter, setFilter] = useState<FilterType>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [search, setSearch] = useState('');
  const [acceptRate, setAcceptRate] = useState(engagementStats.acceptRate);

  const selectedMessage = messages.find((m) => m.id === selectedId) || null;

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)));
  }, []);

  const handleTagChange = useCallback((id: string, tag: TagKey) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, tag } : m)));
  }, []);

  const handleFollowUpChange = useCallback((id: string, followUp: boolean) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, followUp } : m)));
  }, []);

  const handleAccept = useCallback(() => {
    setAcceptRate((prev) => Math.min(100, prev + 2));
  }, []);

  const handleSwitchStage = useCallback(() => {
    setCurrentStage((prev) => ((prev % 3) + 1) as 1 | 2 | 3);
  }, []);

  const getVisibleIds = useCallback(() => {
    return messages
      .filter((m) => {
        if (search) {
          const q = search.toLowerCase();
          if (
            !m.from.name.toLowerCase().includes(q) &&
            !m.from.company.toLowerCase().includes(q) &&
            !m.snippet.toLowerCase().includes(q)
          ) return false;
        }
        if (filter === 'unread' && !m.unread) return false;
        if (filter === 'followup' && !m.followUp) return false;
        if (filter === 'hot' && m.tag !== 'hot') return false;
        if (typeFilter !== 'all' && m.type !== typeFilter) return false;
        return true;
      })
      .map((m) => m.id);
  }, [messages, search, filter, typeFilter]);

  const handlePrev = useCallback(() => {
    const ids = getVisibleIds();
    const idx = ids.indexOf(selectedId || '');
    if (idx > 0) {
      handleSelect(ids[idx - 1]);
    }
  }, [getVisibleIds, selectedId, handleSelect]);

  const handleNext = useCallback(() => {
    const ids = getVisibleIds();
    const idx = ids.indexOf(selectedId || '');
    if (idx < ids.length - 1) {
      handleSelect(ids[idx + 1]);
    }
  }, [getVisibleIds, selectedId, handleSelect]);

  const handleArchive = useCallback(() => {
    const ids = getVisibleIds();
    const idx = ids.indexOf(selectedId || '');
    setMessages((prev) => prev.filter((m) => m.id !== selectedId));
    // Select next message
    const nextId = ids[idx + 1] || ids[idx - 1] || null;
    setSelectedId(nextId);
  }, [getVisibleIds, selectedId]);

  return (
    <div className="flex h-[calc(100vh-96px)] flex-col">
      <StageIndicator
        stage={currentStage}
        trainingProgress={engagementStats.trainingProgress}
        acceptRate={acceptRate}
        onSwitchStage={handleSwitchStage}
      />

      <div className="card flex min-h-0 flex-1 overflow-hidden" data-tour="engagement-inbox">
        <InboxList
          messages={messages}
          selectedId={selectedId}
          stage={currentStage}
          filter={filter}
          typeFilter={typeFilter}
          search={search}
          onSelect={handleSelect}
          onFilterChange={setFilter}
          onTypeFilterChange={setTypeFilter}
          onSearchChange={setSearch}
        />
        <DetailPanel
          message={selectedMessage}
          stage={currentStage}
          onTagChange={handleTagChange}
          onFollowUpChange={handleFollowUpChange}
          onAccept={handleAccept}
          onPrev={handlePrev}
          onNext={handleNext}
          onArchive={handleArchive}
        />
      </div>
    </div>
  );
}
