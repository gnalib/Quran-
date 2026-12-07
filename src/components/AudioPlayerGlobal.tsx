import React, { useRef, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { Play, Pause, X, Volume2, SkipBack, SkipForward } from 'lucide-react';
import { cn } from '../lib/utils';

export function AudioPlayerGlobal() {
  const { audioPlayer, setAudioPlayer } = useStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (audioPlayer.isPlaying && audioPlayer.audioUrl) {
        audioRef.current.play().catch(e => console.error("Audio playback error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [audioPlayer.isPlaying, audioPlayer.audioUrl]);

  if (!audioPlayer.isOpen || !audioPlayer.audioUrl) return null;

  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 p-4 border-t",
      "bg-white/80 dark:bg-quran-black/90 backdrop-blur-md border-gray-200 dark:border-gray-800"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex-1 truncate">
          <p className="font-medium text-sm md:text-base">
            Surah {audioPlayer.currentSurah} {audioPlayer.currentAyah ? `- Ayah ${audioPlayer.currentAyah}` : ''}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
            {audioPlayer.reciter.replace('ar.', '')}
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <audio 
            ref={audioRef} 
            src={audioPlayer.audioUrl} 
            onEnded={() => setAudioPlayer({ isPlaying: false })}
            className="hidden"
          />
          <button 
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            onClick={() => setAudioPlayer({ isPlaying: !audioPlayer.isPlaying })}
          >
            {audioPlayer.isPlaying ? (
              <Pause className="w-6 h-6 text-quran-emerald" fill="currentColor" />
            ) : (
              <Play className="w-6 h-6 text-quran-emerald" fill="currentColor" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setAudioPlayer({ isOpen: false, isPlaying: false })}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-500 hover:text-red-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
