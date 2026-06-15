import { useState, useEffect } from 'react';
import type { Note, NoteCategory } from './types';
import { NoteForm } from './components/NoteForm';
import { NoteCard } from './components/NoteCard';
import { Sidebar } from './components/Sidebar';
import { Moon, Sun, BookOpen, Sparkles } from 'lucide-react';

const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: '🚀 Welcome to Antigravity Notes!',
    content: "This is a premium, offline-first notes manager. You can organize your thoughts using tags, toggle themes on individual note cards, pin important cards, search dynamically, and enjoy a full responsive layout.\n\nAll your data is persisted in browser localStorage, meaning it stays here even if you refresh or close the tab.",
    category: 'Important',
    colorId: 'indigo',
    pinned: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: '💡 Project Idea: React + Tailwind v4',
    content: "Build a beautiful project demonstrating Tailwind CSS v4's direct-in-CSS configuration (using @theme and @custom-variant directives without postcss.config.js) and Vite bundling.",
    category: 'Idea',
    colorId: 'amber',
    pinned: true,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(), // 2 hours ago
  },
  {
    id: '3',
    title: '🛒 Grocery Shopping List',
    content: "- Avocados & Baby Spinach\n- Almond milk (unsweetened)\n- Organic dark roast coffee beans\n- Sourdough loaf\n- Cherry tomatoes",
    category: 'Personal',
    colorId: 'emerald',
    pinned: false,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // 1 day ago
  },
  {
    id: '4',
    title: '📅 Design Sync Preparation',
    content: "Review mobile wireframes for user onboarding. Write comments on contrast accessibility guidelines and micro-interaction timings before the Tuesday morning review.",
    category: 'Work',
    colorId: 'sky',
    pinned: false,
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
  }
];

function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('antigravity_notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse notes from localStorage:', e);
      }
    }
    return INITIAL_NOTES;
  });

  const [selectedCategory, setSelectedCategory] = useState<NoteCategory | 'All'>('All');
  const [showPinnedOnly, setShowPinnedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('antigravity_theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('antigravity_notes', JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('antigravity_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('antigravity_theme', 'light');
    }
  }, [darkMode]);

  const handleAddNote = (title: string, content: string, category: NoteCategory, colorId: string) => {
    const newNote: Note = {
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      title,
      content,
      category,
      colorId,
      pinned: false,
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const handleTogglePin = (id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  // Filter logic
  const filteredNotes = notes.filter((note) => {
    const matchesCategory = selectedCategory === 'All' || note.category === selectedCategory;
    const matchesPinned = !showPinnedOnly || note.pinned;
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPinned && matchesSearch;
  });

  // Sort notes: pinned notes first, then sorted by createdAt descending
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300 flex flex-col relative overflow-hidden">
      {/* Dynamic Background Blurs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 dark:border-slate-900 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-650 dark:bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-600/15">
              <BookOpen className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-none mb-0.5">
                Antigravity Notes
              </h1>
              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase">
                Premium Offline Manager
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-850 text-slate-655 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/60 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer transition-all duration-200 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main App Workspace */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Area */}
          <div className="lg:col-span-1">
            <Sidebar
              notes={notes}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              showPinnedOnly={showPinnedOnly}
              setShowPinnedOnly={setShowPinnedOnly}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </div>

          {/* Form and Notes Dashboard Area */}
          <div className="lg:col-span-3 space-y-8">
            <NoteForm onAddNote={handleAddNote} />

            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-bold tracking-wider uppercase text-slate-400 dark:text-slate-500 flex items-center gap-2">
                  <span>
                    {showPinnedOnly ? 'Pinned Notes' : selectedCategory === 'All' ? 'All Notes' : `${selectedCategory} Notes`}
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-200/50 dark:bg-slate-900 text-slate-550 dark:text-slate-400">
                    {sortedNotes.length}
                  </span>
                </h2>
              </div>

              {sortedNotes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {sortedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      onDelete={handleDeleteNote}
                      onTogglePin={handleTogglePin}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-white/40 dark:bg-slate-900/10 backdrop-blur-xs rounded-2xl border border-dashed border-slate-200 dark:border-slate-900 transition-all duration-300">
                  <div className="inline-flex p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl text-slate-400 dark:text-slate-600 mb-4 animate-pulse">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-slate-700 dark:text-slate-350">
                    No matching notes found
                  </h3>
                  <p className="text-sm text-slate-450 dark:text-slate-500 mt-1.5 max-w-sm mx-auto px-4 leading-relaxed">
                    {searchQuery
                      ? 'No notes matched your query. Try clearing your search or checking spelling.'
                      : 'Get started by creating your very first note! Choose a title, content, category and theme.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 dark:border-slate-900 py-6 text-center text-xs text-slate-400 dark:text-slate-600 bg-white/30 dark:bg-slate-950/20 backdrop-blur-xs transition-colors duration-300 mt-auto">
        <p>© {new Date().getFullYear()} Antigravity Notes. Designed with precision.</p>
      </footer>
    </div>
  );
}

export default App;
