
import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import '../../styles/music.css';

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.25);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const togglePlay = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.warn('No se pudo reproducir el audio:', error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <div className="music-player">
     <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/night-city.mp3`}
        autoPlay
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
     />

      <div className="music-information">
        <span className="music-label">
          NIGHT CITY RADIO // 01
        </span>

        <span className="music-title">
          I Really Want to Stay at Your House
        </span>
      </div>

      <div className="music-controls">
        <button
          onClick={togglePlay}
          aria-label={playing ? 'Pausar' : 'Reproducir'}
        >
          {playing ? <Pause size={17} /> : <Play size={17} />}
        </button>

        <button
          onClick={() => setMuted(!muted)}
          aria-label={muted ? 'Activar sonido' : 'Silenciar'}
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          aria-label="Volumen"
          onChange={(event) =>
            setVolume(Number(event.target.value))
          }
        />
      </div>
    </div>
  );
}
