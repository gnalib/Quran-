import React from 'react';
import { useStore } from '../store/useStore';
import { Settings as SettingsIcon, Globe, Headphones, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export function Settings() {
  const { language, setLanguage, audioPlayer, setAudioPlayer, theme, setTheme } = useStore();

  const reciters = [
    { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy' },
    { id: 'ar.abdulbasitmurattal', name: 'Abdul Basit Abdus Samad' },
    { id: 'ar.mahermuaiqly', name: 'Maher Al-Muaiqly' },
    { id: 'ar.minshawi', name: 'Mohamed Siddiq al-Minshawi' },
  ];

  const languages = [
    { id: 'fr', name: 'Français (Hamidullah)' },
    { id: 'en', name: 'English (Asad)' },
    { id: 'ar', name: 'Arabic Only' },
  ];

  return (
    <div className="space-y-8 max-w-2xl mx-auto w-full">
      <div className="flex flex-col md:flex-row items-center gap-4 mb-12">
        <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/30 text-quran-emerald rounded-2xl flex items-center justify-center">
          <SettingsIcon className="w-8 h-8" />
        </div>
        <div>
          <h1 className="text-3xl font-display font-semibold mb-2">Paramètres</h1>
          <p className="text-gray-600 dark:text-gray-400">Personnalisez votre expérience de lecture.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Theme Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-6">
            <Moon className="w-6 h-6 text-quran-emerald" />
            <h2 className="text-xl font-semibold">Apparence</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setTheme('light')}
              className={cn(
                "p-4 rounded-xl border-2 transition font-medium",
                theme === 'light' ? "border-quran-emerald bg-emerald-50 text-emerald-800 dark:text-emerald-900" : "border-gray-200 dark:border-gray-800 text-gray-600 hover:border-gray-300"
              )}
            >
              Mode Clair
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={cn(
                "p-4 rounded-xl border-2 transition font-medium",
                theme === 'dark' ? "border-quran-emerald bg-emerald-900/30 text-emerald-100" : "border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:border-gray-700"
              )}
            >
              Mode Sombre
            </button>
          </div>
        </motion.div>

        {/* Translation Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-6">
            <Globe className="w-6 h-6 text-quran-emerald" />
            <h2 className="text-xl font-semibold">Traduction</h2>
          </div>
          <div className="space-y-3">
            {languages.map((lang) => (
              <label key={lang.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition">
                <input 
                  type="radio" 
                  name="language" 
                  value={lang.id} 
                  checked={language === lang.id}
                  onChange={(e) => setLanguage(e.target.value as any)}
                  className="w-5 h-5 text-quran-emerald focus:ring-quran-emerald border-gray-300"
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">{lang.name}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Audio Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-800 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-6">
            <Headphones className="w-6 h-6 text-quran-emerald" />
            <h2 className="text-xl font-semibold">Récitateur Audio</h2>
          </div>
          <div className="space-y-3">
            {reciters.map((reciter) => (
              <label key={reciter.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition">
                <input 
                  type="radio" 
                  name="reciter" 
                  value={reciter.id} 
                  checked={audioPlayer.reciter === reciter.id}
                  onChange={(e) => setAudioPlayer({ reciter: e.target.value })}
                  className="w-5 h-5 text-quran-emerald focus:ring-quran-emerald border-gray-300"
                />
                <span className="font-medium text-gray-800 dark:text-gray-200">{reciter.name}</span>
              </label>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
