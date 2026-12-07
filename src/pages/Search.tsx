import React, { useState } from 'react';
import { searchAyahs } from '../services/api';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function Search() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await searchAyahs(query, 'fr');
      setResults(data);
    } catch (err) {
      setError("Erreur lors de la recherche. Essayez un autre mot-clé.");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto w-full">
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-display font-semibold">Rechercher dans le Coran</h1>
        <p className="text-gray-600 dark:text-gray-400">Trouvez des versets par mots-clés dans les traductions.</p>
      </div>

      <form onSubmit={handleSearch} className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <SearchIcon className="w-6 h-6 text-gray-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Entrez un mot-clé (ex: miséricorde, lumière...)"
          className="w-full pl-14 pr-6 py-4 text-lg rounded-2xl border-2 border-gray-200 dark:border-gray-800 bg-white dark:bg-quran-black focus:ring-4 focus:ring-quran-emerald/20 focus:border-quran-emerald outline-none transition shadow-sm"
        />
        <button 
          type="submit"
          disabled={loading}
          className="absolute right-3 top-3 bottom-3 px-6 bg-quran-emerald text-white font-medium rounded-xl hover:bg-emerald-700 transition flex items-center justify-center disabled:opacity-70"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Rechercher"}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 rounded-xl text-center">
          {error}
        </div>
      )}

      {results && results.matches && (
        <div className="space-y-6 mt-8">
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            {results.count} résultat(s) trouvé(s) pour "{query}"
          </p>
          
          <div className="space-y-4">
            {results.matches.map((match: any, index: number) => (
              <motion.div 
                key={match.number}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link 
                  to={`/surahs/${match.surah.number}`}
                  className="block bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-md hover:border-quran-emerald/30 transition group"
                >
                  <div className="flex items-center gap-3 mb-4 text-sm font-medium text-emerald-600">
                    <span className="bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                      Sourate {match.surah.englishName} ({match.surah.number})
                    </span>
                    <span className="bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
                      Verset {match.numberInSurah}
                    </span>
                  </div>
                  
                  <div className="text-lg text-gray-800 dark:text-gray-200" dangerouslySetInnerHTML={{ 
                    __html: match.text.replace(new RegExp(query, 'gi'), (m: string) => `<span class="bg-quran-gold/30 text-quran-black dark:text-quran-white font-semibold px-1 rounded">${m}</span>`) 
                  }} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
