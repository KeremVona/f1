import React from 'react';
import type { Note, NoteCategory } from '../types';
import { CATEGORIES } from '../types';
import { Search, Grid, Star, FileText, CheckSquare, Briefcase, Heart, Lightbulb, AlertTriangle } from 'lucide-react';

interface SidebarProps {
  notes: Note[];
  selectedCategory: NoteCategory | 'All';
  setSelectedCategory: (category: NoteCategory | 'All') => void;
  showPinnedOnly: boolean;
  setShowPinnedOnly: (val: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  notes,
  selectedCategory,
  setSelectedCategory,
  showPinnedOnly,
  setShowPinnedOnly,
  searchQuery,
  setSearchQuery,
}) => {
  const totalNotes = notes.length;
  const pinnedCount = notes.filter((n) => n.pinned).length;

  const getCategoryCount = (category: NoteCategory) => {
    return notes.filter((n) => n.category === category).length;
  };

  const getCategoryIcon = (category: NoteCategory) => {
    switch (category) {
      case 'Work':
        return <Briefcase className="w-4 h-4" />;
      case 'Personal':
        return <Heart className="w-4 h-4" />;
      case 'Idea':
        return <Lightbulb className="w-4 h-4" />;
      case 'Todo':
        return <CheckSquare className="w-4 h-4" />;
      case 'Important':
        return <AlertTriangle className="w-4 h-4 text-rose-500 dark:text-rose-400" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: NoteCategory) => {
    switch (category) {
      case 'Work': return 'text-indigo-500 dark:text-indigo-400';
      case 'Personal': return 'text-emerald-500 dark:text-emerald-400';
      case 'Idea': return 'text-amber-500 dark:text-amber-400';
      case 'Todo': return 'text-purple-500 dark:text-purple-400';
      case 'Important': return 'text-rose-500 dark:text-rose-400';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <div className="relative group">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors duration-200" />
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search note titles or contents..."
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
        />
      </div>

      {/* Main Filters Box */}
      <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5 shadow-xs">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Quick Filters
          </h3>
          <div className="space-y-1">
            <button
              onClick={() => {
                setSelectedCategory('All');
                setShowPinnedOnly(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === 'All' && !showPinnedOnly
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-850 dark:text-slate-100 font-semibold'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Grid className="w-4.5 h-4.5 opacity-70" />
                All Notes
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400">
                {totalNotes}
              </span>
            </button>

            <button
              onClick={() => setShowPinnedOnly(!showPinnedOnly)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                showPinnedOnly
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/15'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Star className={`w-4.5 h-4.5 ${showPinnedOnly ? 'fill-current text-amber-500' : 'opacity-70'}`} />
                Pinned Notes
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${showPinnedOnly ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300' : 'bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400'}`}>
                {pinnedCount}
              </span>
            </button>
          </div>
        </div>

        <div className="border-t border-slate-150 dark:border-slate-800/60 pt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
            Categories
          </h3>
          <div className="space-y-1">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat);
              const isSelected = selectedCategory === cat && !showPinnedOnly;
              const catColor = getCategoryColor(cat);

              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setShowPinnedOnly(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-850 dark:text-slate-100 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  <span className={`flex items-center gap-2.5 ${isSelected ? catColor : 'opacity-80'}`}>
                    {getCategoryIcon(cat)}
                    {cat}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Statistics Panel (Premium Touch) */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl p-5 shadow-lg shadow-indigo-500/15">
        <h4 className="text-sm font-bold tracking-wide mb-1 flex items-center gap-2">
          <span>💡</span> Note Taking Power
        </h4>
        <p className="text-indigo-100 text-[11px] leading-relaxed mb-4">
          Keep notes clean and organized by category. Add colors to quickly scan important ideas!
        </p>
        
        {/* Category distribution visualization */}
        <div className="space-y-2.5">
          <div className="flex justify-between text-xs font-semibold text-indigo-150">
            <span>Organization Rate</span>
            <span>{totalNotes > 0 ? Math.round(((totalNotes - getCategoryCount('Personal')) / totalNotes) * 100) : 0}%</span>
          </div>
          <div className="w-full bg-indigo-950/25 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-300 h-full rounded-full transition-all duration-500"
              style={{
                width: `${totalNotes > 0 ? Math.max(10, Math.round(((totalNotes - getCategoryCount('Personal')) / totalNotes) * 100)) : 0}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
