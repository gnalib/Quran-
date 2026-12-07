import React, { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Moon, Sun, BookOpen, Search, Home, Bookmark as BookmarkIcon, Settings as SettingsIcon, Menu, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { AudioPlayerGlobal } from './AudioPlayerGlobal';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils'; // Keep local utility if needed

export function Layout() {
  const { theme, setTheme } = useStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const navItems = [
    { name: 'Accueil', path: '/', icon: Home },
    { name: 'Sourates', path: '/surahs', icon: BookOpen },
    { name: 'Recherche', path: '/search', icon: Search },
    { name: 'Favoris', path: '/bookmarks', icon: BookmarkIcon },
    { name: 'Paramètres', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-quran-emerald/30">
      <header className="sticky top-0 z-40 w-full backdrop-blur flex-none border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-quran-black/70">
        <div className="max-w-8xl mx-auto">
          <div className="py-4 px-4 sm:px-6 lg:px-8 mx-auto flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-quran-emerald text-white flex items-center justify-center rounded-lg shadow-sm shadow-quran-emerald/20 group-hover:shadow-quran-emerald/40 transition-shadow">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="font-display font-semibold text-xl tracking-tight hidden sm:block">Al Quran</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                return (
                  <Link 
                    key={item.path} 
                    to={item.path} 
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-quran-emerald flex items-center gap-2",
                      isActive ? "text-quran-emerald" : "text-gray-600 dark:text-gray-300"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-600 dark:text-gray-300 hidden sm:block"
                aria-label="Toggle dark mode"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              </button>
              
              <button 
                className="md:hidden p-2 text-gray-600 dark:text-gray-300"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white dark:bg-quran-black md:hidden flex flex-col"
          >
            <div className="p-4 flex justify-between items-center bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
              <span className="font-display font-semibold text-lg text-quran-emerald ml-4">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 p-4 flex-1 overflow-y-auto">
              {navItems.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "p-4 rounded-2xl flex items-center gap-4 text-lg font-medium transition-colors border",
                    location.pathname === item.path 
                      ? "bg-emerald-50 dark:bg-emerald-900/20 text-quran-emerald border-emerald-100 dark:border-emerald-800" 
                      : "hover:bg-gray-50 dark:hover:bg-gray-900 border-transparent text-gray-700 dark:text-gray-300"
                  )}
                >
                  <item.icon className="w-6 h-6" />
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 flex justify-center">
              <button
                onClick={() => { toggleTheme(); setMobileMenuOpen(false); }}
                className="flex items-center gap-3 w-full justify-center p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl font-medium"
              >
                {theme === 'light' ? <><Moon className="w-5 h-5"/> Mode sombre</> : <><Sun className="w-5 h-5"/> Mode clair</>}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col pt-8 pb-32">
        <Outlet />
      </main>

      <AudioPlayerGlobal />
    </div>
  );
}
