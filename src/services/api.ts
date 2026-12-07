export const fetchSurahs = async () => {
  const res = await fetch('https://api.alquran.cloud/v1/surah');
  if (!res.ok) throw new Error('Failed to fetch surahs');
  const data = await res.json();
  return data.data; // Array of surahs
};

export const fetchSurahDetail = async (surahNumber: number, translation: string = 'fr.hamidullah', reciter: string = 'ar.alafasy') => {
  // We fetch standard arabic, translation, and audio separately or together if possible.
  // Using multiple editions: arabic, translation, audio
  const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,${translation},${reciter}`);
  if (!res.ok) throw new Error('Failed to fetch surah details');
  const data = await res.json();
  return data.data; // Array of 3 editions (Arabic, Translation, Audio)
};

export const searchAyahs = async (query: string, language: string = 'fr') => {
  // language here defines which edition to search (e.g. 'fr' -> 'fr.hamidullah')
  const edition = language === 'fr' ? 'fr.hamidullah' : language === 'en' ? 'en.asad' : 'quran-simple';
  const res = await fetch(`https://api.alquran.cloud/v1/search/${query}/all/${edition}`);
  if (!res.ok) throw new Error('Failed to search');
  const data = await res.json();
  return data.data;
};
