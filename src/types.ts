export type NoteCategory = 'Personal' | 'Work' | 'Idea' | 'Todo' | 'Important';

export interface NoteColor {
  id: string;
  name: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  accentClass: string;
  gradientClass: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  colorId: string; // references NoteColor.id
  pinned: boolean;
  createdAt: string;
}

export const NOTE_COLORS: NoteColor[] = [
  {
    id: 'indigo',
    name: 'Indigo',
    bgClass: 'bg-indigo-500/5 dark:bg-indigo-950/20',
    borderClass: 'border-indigo-200 dark:border-indigo-800/40 hover:border-indigo-400 dark:hover:border-indigo-600',
    textClass: 'text-indigo-800 dark:text-indigo-200',
    accentClass: 'bg-indigo-500',
    gradientClass: 'from-indigo-500/10 to-purple-500/10',
  },
  {
    id: 'rose',
    name: 'Rose',
    bgClass: 'bg-rose-500/5 dark:bg-rose-950/20',
    borderClass: 'border-rose-200 dark:border-rose-800/40 hover:border-rose-400 dark:hover:border-rose-600',
    textClass: 'text-rose-800 dark:text-rose-200',
    accentClass: 'bg-rose-500',
    gradientClass: 'from-rose-500/10 to-red-500/10',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    bgClass: 'bg-emerald-500/5 dark:bg-emerald-950/20',
    borderClass: 'border-emerald-200 dark:border-emerald-800/40 hover:border-emerald-400 dark:hover:border-emerald-600',
    textClass: 'text-emerald-800 dark:text-emerald-200',
    accentClass: 'bg-emerald-500',
    gradientClass: 'from-emerald-500/10 to-teal-500/10',
  },
  {
    id: 'amber',
    name: 'Amber',
    bgClass: 'bg-amber-500/5 dark:bg-amber-950/20',
    borderClass: 'border-amber-200 dark:border-amber-800/40 hover:border-amber-400 dark:hover:border-amber-600',
    textClass: 'text-amber-800 dark:text-amber-200',
    accentClass: 'bg-amber-500',
    gradientClass: 'from-amber-500/10 to-orange-500/10',
  },
  {
    id: 'sky',
    name: 'Sky',
    bgClass: 'bg-sky-500/5 dark:bg-sky-950/20',
    borderClass: 'border-sky-200 dark:border-sky-800/40 hover:border-sky-400 dark:hover:border-sky-600',
    textClass: 'text-sky-800 dark:text-sky-200',
    accentClass: 'bg-sky-500',
    gradientClass: 'from-sky-500/10 to-blue-500/10',
  },
];

export const CATEGORIES: NoteCategory[] = ['Personal', 'Work', 'Idea', 'Todo', 'Important'];
