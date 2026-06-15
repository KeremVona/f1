import React, { useState } from 'react';
import type { NoteCategory } from '../types';
import { NOTE_COLORS, CATEGORIES } from '../types';
import { Plus, Check, AlertCircle } from 'lucide-react';

interface NoteFormProps {
  onAddNote: (title: string, content: string, category: NoteCategory, colorId: string) => void;
}

export const NoteForm: React.FC<NoteFormProps> = ({ onAddNote }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<NoteCategory>('Personal');
  const [colorId, setColorId] = useState('indigo');
  const [error, setError] = useState('');

  const activeColor = NOTE_COLORS.find((c) => c.id === colorId) || NOTE_COLORS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() && !content.trim()) {
      setError('Please provide a title or content for your note.');
      return;
    }

    onAddNote(title.trim(), content.trim(), category, colorId);
    
    // Reset form
    setTitle('');
    setContent('');
    setCategory('Personal');
    setColorId('indigo');
    setError('');
  };

  const getCategoryBadgeClass = (cat: NoteCategory) => {
    const isActive = category === cat;
    if (isActive) {
      switch (cat) {
        case 'Work': return 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20';
        case 'Personal': return 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20';
        case 'Idea': return 'bg-amber-500 text-white shadow-md shadow-amber-500/20';
        case 'Todo': return 'bg-purple-500 text-white shadow-md shadow-purple-500/20';
        case 'Important': return 'bg-rose-500 text-white shadow-md shadow-rose-500/20';
      }
    }
    return 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-slate-600 dark:text-slate-350';
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`p-6 rounded-2xl border transition-all duration-300 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md ${
        error ? 'border-rose-400 dark:border-rose-900/50' : 'border-slate-200 dark:border-slate-800'
      } shadow-md shadow-slate-100 dark:shadow-none`}
    >
      <h2 className="text-xl font-bold text-slate-800 dark:text-slate-150 mb-5 flex items-center gap-2">
        <span className={`w-2 h-6 rounded-full ${activeColor.accentClass} transition-colors duration-300`} />
        Create a New Note
      </h2>

      {error && (
        <div className="mb-4 p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Title Input */}
      <div className="mb-4">
        <label htmlFor="title" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Title
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError('');
          }}
          placeholder="Give your note a title..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
        />
      </div>

      {/* Content Input */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="content" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Note Content
          </label>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {content.length} characters
          </span>
        </div>
        <textarea
          id="content"
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError('');
          }}
          rows={5}
          placeholder="Write down your thoughts, ideas, or reminders..."
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 resize-y min-h-[120px]"
        />
      </div>

      {/* Category Selection */}
      <div className="mb-5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 uppercase tracking-wide cursor-pointer ${getCategoryBadgeClass(
                cat
              )}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Color & Submit Row */}
      <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between pt-4 border-t border-slate-150 dark:border-slate-800/60">
        {/* Color Palette */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Card Theme
          </label>
          <div className="flex gap-2">
            {NOTE_COLORS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setColorId(col.id)}
                className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center transition-transform duration-200 ${col.accentClass} hover:scale-110 active:scale-95`}
                title={col.name}
              >
                {colorId === col.id && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full sm:w-auto px-5 py-3 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-semibold text-sm rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 shadow-lg shadow-indigo-600/15"
        >
          <Plus className="w-4.5 h-4.5" />
          Add Note
        </button>
      </div>
    </form>
  );
};
