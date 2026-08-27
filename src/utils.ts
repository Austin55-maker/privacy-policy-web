import React from 'react';

/**
 * Highlights matches of a query term within a text block.
 * Returns an array of React element nodes with matched characters wrapped in styled accent spans.
 */
export function highlightText(text: string, query: string): React.ReactNode[] {
  if (!query || !query.trim()) {
    return [text];
  }

  // Escape regex special characters
  const escapedQuery = query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, i) =>
    regex.test(part)
      ? React.createElement('mark', { key: i, className: 'bg-yellow-500/30 text-yellow-900 border-b border-yellow-500/50 rounded-xs px-0.5 font-medium' }, part)
      : part
  );
}
