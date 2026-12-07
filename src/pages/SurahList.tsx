import React, { useEffect, useState } from 'react';
import { fetchSurahs } from '../services/api';
import { Surah } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export function SurahList() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchSurahs().then(data => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const filteredSurahs = surahs.filter(s => 
    s.englishName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.englishNameTranslation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.number.toString().includes(searchQuery)
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-semibold mb-2">Sourates</h1>
          <p className="text-gray-600 dark:text-gray-400">Parcourez les 114 sourates du Saint Coran.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Chercher une sourate..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-quran-black focus:ring-2 focus:ring-quran-emerald focus:border-transparent outline-none transition"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSurahs.map((surah, i) => (
            <motion.div
              key={surah.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.02, 0.3) }} // Cap delay
            >
              <Link 
                to={`/surahs/${surah.number}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-quran-emerald/30 transition group"
              >
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="absolute inset-0 w-full h-full text-gray-200 dark:text-gray-800 group-hover:text-quran-emerald/20 transition-colors" viewBox="0 0 100 100">
                     <path d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" fill="currentColor" />
                  </svg>
                  <span className="relative z-10 text-sm font-medium text-gray-700 dark:text-gray-300">{surah.number}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg group-hover:text-quran-emerald transition-colors">{surah.englishName}</h3>
                  <p className="text-sm text-gray-500">{surah.englishNameTranslation}</p>
                </div>
                <div className="text-right flex flex-col justify-between h-full">
                  <p className="font-arabic text-xl text-gray-900 dark:text-gray-100">{surah.name}</p>
                  <p className="text-xs text-gray-500 uppercase mt-2">{surah.numberOfAyahs} Ayahs</p>
                </div>
              </Link>
            </motion.div>
          ))}
          {filteredSurahs.length === 0 && (
             <div className="col-span-full py-12 text-center text-gray-500">
               Aucune sourate trouvée.
             </div>
          )}
        </div>
      )}
    </div>
  );
}
