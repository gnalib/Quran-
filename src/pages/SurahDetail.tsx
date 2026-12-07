import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { fetchSurahDetail } from '../services/api';
import { Play, Pause, Bookmark as BookmarkIcon, Copy, Share2, Info } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Bookmark } from '../types';

export function SurahDetail() {
  const { id } = useParams<{ id: string }>();
  const surahNumber = parseInt(id || '1', 10);
  
  const [data, setData] = useState<any>(null); // holds arabic, translation, audio
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { audioPlayer, setAudioPlayer, bookmarks, addBookmark, removeBookmark, setLastRead, language } = useStore();
  
  // Choose translation based on language setting
  const translationEdition = language === 'fr' ? 'fr.hamidullah' : 'en.asad';
  const reciterEdition = audioPlayer.reciter; // 'ar.alafasy'

  useEffect(() => {
    setLoading(true);
    fetchSurahDetail(surahNumber, translationEdition, reciterEdition)
      .then((res) => {
        setData(res);
        setLoading(false);
        // Automatically save as last read on first load
        if (res && res[0]) {
           setLastRead({
             surahNumber: res[0].number,
             ayahNumber: 1,
             surahName: res[0].englishName,
             timestamp: new Date().toISOString()
           });
        }
      })
      .catch((err) => {
        console.error(err);
        setError('Erreur lors du chargement de la sourate.');
        setLoading(false);
      });
  }, [surahNumber, translationEdition, reciterEdition, setLastRead]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <div className="w-12 h-12 border-4 border-quran-emerald border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-500">Chargement de la sourate...</p>
      </div>
    );
  }

  if (error || !data || data.length < 2) {
    return (
      <div className="text-center py-32 text-red-500">
        <p>{error || "Impossible de charger les données."}</p>
      </div>
    );
  }

  const arabicData = data[0];
  const translationData = data[1];
  const audioData = data.length > 2 ? data[2] : null;

  const playAyah = (ayahNumberInSurah: number) => {
    if (!audioData) return;
    const ayahAudio = audioData.ayahs.find((a: any) => a.numberInSurah === ayahNumberInSurah);
    if (ayahAudio && ayahAudio.audio) {
      setAudioPlayer({
        isOpen: true,
        currentSurah: surahNumber,
        currentAyah: ayahNumberInSurah,
        audioUrl: ayahAudio.audio,
        isPlaying: true
      });
    }
  };

  const isBookmarked = (ayahNumber: number) => {
    return bookmarks.some(b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber);
  };

  const toggleBookmark = (ayahNumber: number, text: string) => {
    if (isBookmarked(ayahNumber)) {
      removeBookmark(surahNumber, ayahNumber);
    } else {
      addBookmark({
        surahNumber,
        ayahNumber,
        surahName: arabicData.englishName,
        text,
        addedAt: new Date().toISOString()
      });
    }
  };

  const handleCopy = (text: string, translation: string) => {
    navigator.clipboard.writeText(`${text}\n\n${translation}`);
    // Ideally add a toast here
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Surah Header Card */}
      <div className="bg-gradient-to-br from-quran-emerald to-emerald-800 rounded-3xl p-8 text-white text-center shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] mix-blend-overlay"></div>
        <div className="relative z-10 space-y-4">
          <h1 className="font-arabic text-5xl md:text-6xl mb-4 leading-normal">{arabicData.name}</h1>
          <h2 className="text-2xl md:text-3xl font-display font-semibold">{arabicData.englishName}</h2>
          <p className="text-emerald-50 text-lg">{arabicData.englishNameTranslation}</p>
          <div className="flex items-center justify-center gap-4 text-sm uppercase tracking-widest text-emerald-100 font-medium pt-4 border-t border-emerald-700/50 w-max mx-auto px-8">
            <span>{arabicData.revelationType === 'Meccan' ? 'Mecquoise' : 'Médinoise'}</span>
            <span>•</span>
            <span>{arabicData.numberOfAyahs} Versets</span>
          </div>
        </div>
      </div>

      {/* Bismillah */}
      {surahNumber !== 1 && surahNumber !== 9 && (
        <div className="text-center py-8 font-arabic text-4xl text-quran-black dark:text-quran-white">
          بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
        </div>
      )}

      {/* Ayahs List */}
      <div className="space-y-6">
        {arabicData.ayahs.map((ayah: any, index: number) => {
          const transAyah = translationData.ayahs[index];
          const isPlaying = audioPlayer.isPlaying && audioPlayer.currentSurah === surahNumber && audioPlayer.currentAyah === ayah.numberInSurah;

          return (
            <motion.div 
              key={ayah.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800 transition-colors group"
              onClick={() => setLastRead({ surahNumber, ayahNumber: ayah.numberInSurah, surahName: arabicData.englishName, timestamp: new Date().toISOString() })}
            >
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-quran-emerald flex items-center justify-center font-medium shadow-sm">
                    {ayah.numberInSurah}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {audioData && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); playAyah(ayah.numberInSurah); }}
                      className={cn(
                        "p-2 rounded-full transition-colors",
                        isPlaying ? "bg-quran-emerald text-white" : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
                      )}
                      title="Lire l'audio"
                    >
                      {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                  )}
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleCopy(ayah.text, transAyah.text); }}
                    className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    title="Copier"
                  >
                    <Copy className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleBookmark(ayah.numberInSurah, ayah.text); }}
                    className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <BookmarkIcon className="w-5 h-5" fill={isBookmarked(ayah.numberInSurah) ? 'currentColor' : 'none'} color={isBookmarked(ayah.numberInSurah) ? '#059669' : undefined} />
                  </button>
                </div>
              </div>

              {/* Text Content */}
              <div className="space-y-8">
                <div className="font-arabic text-3xl md:text-4xl text-right leading-[2.5] text-quran-black dark:text-quran-white outline-none" dir="rtl">
                  {ayah.text}
                </div>
                <div className="text-gray-600 dark:text-gray-300 text-lg md:text-xl leading-relaxed">
                  {transAyah.text}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
