import React from 'react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { Bookmark as BookmarkIcon, Trash2 } from 'lucide-react';
import { motion } from 'motion/react';

export function Bookmarks() {
  const { bookmarks, removeBookmark } = useStore();

  return (
    <div className="space-y-8 max-w-4xl mx-auto w-full">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-semibold mb-2">Favoris</h1>
          <p className="text-gray-600 dark:text-gray-400">Vos versets sauvegardés pour une consultation rapide.</p>
        </div>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-32 bg-white dark:bg-gray-900 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <BookmarkIcon className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700 mb-4" />
          <h2 className="text-xl font-medium mb-2">Aucun favori</h2>
          <p className="text-gray-500 mb-6">Vous n'avez pas encore sauvegardé de versets.</p>
          <Link to="/surahs" className="inline-flex items-center gap-2 bg-quran-emerald text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-700 transition">
            Parcourir les sourates
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {bookmarks.map((bookmark, index) => (
            <motion.div
              key={`${bookmark.surahNumber}-${bookmark.ayahNumber}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-800 shadow-sm relative group"
            >
              <div className="flex justify-between items-start mb-6">
                 <Link 
                   to={`/surahs/${bookmark.surahNumber}`}
                   className="inline-flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-full hover:bg-emerald-100 transition"
                 >
                   {bookmark.surahName} • Verset {bookmark.ayahNumber}
                 </Link>
                 <button 
                  onClick={() => removeBookmark(bookmark.surahNumber, bookmark.ayahNumber)}
                  className="p-2 text-gray-400 hover:text-red-500 bg-gray-50 dark:bg-gray-800 rounded-full transition opacity-0 group-hover:opacity-100"
                  title="Supprimer des favoris"
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
              <div className="font-arabic text-3xl text-right leading-[2.5] text-quran-black dark:text-quran-white mb-6" dir="rtl">
                {bookmark.text}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
