'use client';

import { MessageCircle } from 'lucide-react';

export function SupportButton() {
  return (
    <button
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white transition-colors hover:bg-gray-800"
      aria-label="Support"
    >
      <MessageCircle size={20} />
    </button>
  );
}
