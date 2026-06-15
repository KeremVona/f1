import React from 'react';
import type { Note } from '../types';
import { NOTE_COLORS } from '../types';
import { Pin, Trash2, Calendar, Tag } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onTogglePin }) => {
  const color = NOTE_COLORS.find((c) => c.id === note.colorId) || NOTE_COLORS[0];

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'Work':
        return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10';
      case 'Personal':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10';
      case 'Idea':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/10';
      case 'Todo':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/10';
      case 'Important':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/10';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/10';
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      className={`group relative flex flex-col justify-between p-6 rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20 ${color.bgClass} ${color.borderClass} ${
        note.pinned ? 'ring-2 ring-indigo-500/30 dark:ring-indigo-500/20' : ''
      }`}
    >
      {/* Glow Effect */}
      <div className={`absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br ${color.gradientClass} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

      <div>
        {/* Header: Title and Pin */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight line-clamp-2 leading-snug">
            {note.title || <span className="italic opacity-50 font-normal">Untitled Note</span>}
          </h3>
          <button
            onClick={() => onTogglePin(note.id)}
            className={`p-1.5 rounded-lg transition-all duration-200 cursor-pointer ${
              note.pinned
                ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/25'
                : 'text-slate-400 dark:text-slate-500 hover:bg-slate-500/10 hover:text-slate-600 dark:hover:text-slate-300'
            }`}
            title={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            <Pin className={`w-4 h-4 ${note.pinned ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Content */}
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap break-words mb-6 line-clamp-6">
          {note.content}
        </p>
      </div>

      {/* Footer: Meta details & actions */}
      <div className="mt-auto pt-4 border-t border-slate-150 dark:border-slate-800/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 opacity-60" />
            {formatDate(note.createdAt)}
          </span>
          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${getCategoryStyles(note.category)}`}>
            <Tag className="w-2.5 h-2.5 opacity-80" />
            {note.category}
          </span>
        </div>

        <button
          onClick={() => onDelete(note.id)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 dark:text-slate-500 dark:hover:text-rose-400 dark:hover:bg-rose-950/35 transition-all duration-200 cursor-pointer"
          title="Delete note"
        >
          <Trash2 className="w-4.5 h-4.5" />
        </button>
      </div>
    </div>
  );
};
