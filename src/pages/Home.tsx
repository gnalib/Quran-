import React, { useEffect, useState } from 'react';
import { fetchSurahs } from '../services/api';
import { Surah } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { BookOpen, Clock, Heart } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Home() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const { lastRead } = useStore();

  useEffect(() => {
    fetchSurahs().then(data => {
      setSurahs(data);
      setLoading(false);
    });
  }, []);

  const quickLinks = [
    { surah: 36, name: 'Ya-Sin' },
    { surah: 55, name: 'Ar-Rahman' },
    { surah: 56, name: 'Al-Waqi\'ah' },
    { surah: 67, name: 'Al-Mulk' },
  ];

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-quran-emerald to-emerald-800 text-white p-8 sm:p-12 shadow-xl">
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4">
          <BookOpen className="w-96 h-96" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
            Le Saint Coran
          </h1>
          <p className="text-emerald-50 text-lg sm:text-xl max-w-xl">
            Lisez, étudiez et écoutez la parole divine avec une interface moderne et apaisante.
          </p>
          {lastRead ? (
            <Link 
              to={`/surahs/${lastRead.surahNumber}`}
              className="inline-flex items-center gap-3 bg-white text-quran-emerald px-6 py-3 rounded-full font-medium hover:bg-emerald-50 transition shadow-lg"
            >
              <Clock className="w-5 h-5" />
              Reprendre: {lastRead.surahName} (Ayah {lastRead.ayahNumber})
            </Link>
          ) : (
            <Link 
              to="/surahs"
              className="inline-flex items-center gap-3 bg-white text-quran-emerald px-6 py-3 rounded-full font-medium hover:bg-emerald-50 transition shadow-lg"
            >
              Commencer la lecture
            </Link>
          )}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold font-display">Sourates recommandées</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickLinks.map((link, i) => {
            const surah = surahs.find(s => s.number === link.surah);
            return (
              <motion.div
                key={link.surah}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={`/surahs/${link.surah}`}
                  className="block p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-quran-emerald/30 dark:hover:border-quran-emerald/30 transition group"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-quran-emerald flex items-center justify-center text-sm font-medium">
                      {link.surah}
                    </span>
                    <Heart className="w-4 h-4 text-gray-300 dark:text-gray-700 font-arabic" />
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-quran-emerald transition-colors">{link.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-arabic text-right mb-1">
                    {surah?.name}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold font-display">Sourates récentes</h2>
          <Link to="/surahs" className="text-sm font-medium text-quran-emerald hover:underline">
            Voir tout
          </Link>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {surahs.slice(0, 6).map((surah, i) => (
              <motion.div
                key={surah.number}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link 
                  to={`/surahs/${surah.number}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md hover:border-quran-emerald/30 transition group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-sm font-medium bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cGF0aCBkPSJNMzYgMjcuNUw1MCAxNUw2NCAyNy41TDY0IDUwTDUwIDYyLjVMMzYgNTBaIiBmaWxsPSJub25lIiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iMiIvPjwvc3ZnPg==')] bg-center bg-no-repeat bg-contain">
                    <span className="text-gray-600 dark:text-gray-300">{surah.number}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold group-hover:text-quran-emerald transition-colors">{surah.englishName}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{surah.revelationType} • {surah.numberOfAyahs} Ayahs</p>
                  </div>
                  <div className="text-right">
                    <p className="font-arabic text-xl text-gray-900 dark:text-gray-100">{surah.name}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
