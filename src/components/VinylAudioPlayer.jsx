import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Check } from 'lucide-react';
import './VinylAudioPlayer.css';

// SOLO HWAL HWAL VIENE DESBLOQUEADA DE INICIO
export const CANCIONES_TODAS = [
  { id: 'hwal', titulo: 'Hwal Hwal (Principal)', src: '/musica/Hwal_Hwal.mp3', unlocked: true, miniatura: '/miniaturas/mandarinas.jpg' },
  { id: 'morfina', titulo: 'Morfina (Día 3)', src: '/musica/morfina.mp3', diaUnlocked: 3, miniatura: '/miniaturas/morfina.jpg' },
  { id: 'arcane', titulo: 'Arcane (Día 4)', src: '/musica/Arcane.mp3', diaUnlocked: 4, miniatura: '/miniaturas/arcane.jpg' },
  { id: 'bme', titulo: 'Beginning Middle End (Día 8)', src: '/musica/BeginningMiddleEnd.mp3', diaUnlocked: 8, miniatura: '/miniaturas/BeginningMiddleEnd.jpeg' },
  { id: 'serendipity', titulo: 'Serendipity (Día 23)', src: '/musica/SERENDIPITY.mp3', diaUnlocked: 23, miniatura: '/miniaturas/serendipity.jpg' },
  { id: 'electric_love', titulo: 'Electric Love (Día 31)', src: '/musica/electric_love.mp3', diaUnlocked: 31, miniatura: '/miniaturas/electric_love.jpg' }
];

export default function VinylAudioPlayer({ pausarMainGlobal, diasDesbloqueados = [], cancionForzada }) {
  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  const [cancionActual, setCancionActual] = useState('/musica/Hwal_Hwal.mp3');
  const [estaSonando, setEstaSonando] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cancionObjActual = CANCIONES_TODAS.find(c => c.src === cancionActual);

  const fadeInAudio = (startTime = 0) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (startTime > 0) {
      audio.currentTime = startTime;
    }

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setEstaSonando(true);
          clearInterval(fadeIntervalRef.current);
          let vol = 0;
          fadeIntervalRef.current = setInterval(() => {
            vol += 0.05;
            if (vol >= 1) {
              audio.volume = 1;
              clearInterval(fadeIntervalRef.current);
            } else {
              audio.volume = vol;
            }
          }, 100);
        })
        .catch((e) => console.log("Audio retenido por navegador:", e));
    }
  };

  useEffect(() => {
    fadeInAudio();
    return () => clearInterval(fadeIntervalRef.current);
  }, []);

  // Manejar reproducción forzada (Día 31: Electric Love desde segundo 50)
  useEffect(() => {
    if (cancionForzada) {
      setCancionActual(cancionForzada.src);
      setTimeout(() => {
        fadeInAudio(cancionForzada.startTime || 0);
      }, 100);
    }
  }, [cancionForzada]);

  // Pausar si suena un audio/video interior
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (pausarMainGlobal) {
      audio.pause();
      setEstaSonando(false);
    }
  }, [pausarMainGlobal]);

  // Cerrar menú al hacer clic afuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setMenuAbierto(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (estaSonando) {
      audio.pause();
      setEstaSonando(false);
    } else {
      fadeInAudio();
    }
  };

  const cambiarCancionPrincipal = (src) => {
    setCancionActual(src);
    setTimeout(() => fadeInAudio(0), 100);
  };

  // Filtro estricto: Solo Hwal Hwal o días explícitamente abiertos
  const cancionesVisibles = CANCIONES_TODAS.filter(
    (song) => song.unlocked || diasDesbloqueados.includes(song.diaUnlocked)
  );

  return (
    <div className="vinyl-player-fixed" ref={containerRef}>
      <audio ref={audioRef} src={cancionActual} loop />

      <button 
        className={`vinyl-btn ${estaSonando ? 'spinning' : 'paused'}`}
        onClick={() => setMenuAbierto(!menuAbierto)}
        title="Música de fondo"
      >
        <div className="vinyl-btn-grooves" />
        <div className="vinyl-btn-center">
          {cancionObjActual?.miniatura ? (
            <img src={cancionObjActual.miniatura} alt="Portada" className="vinyl-btn-cover-img" />
          ) : estaSonando ? (
            <Volume2 size={16} color="#ffffff" />
          ) : (
            <VolumeX size={16} color="#ffffff" />
          )}
        </div>
      </button>

      {menuAbierto && (
        <div className="vinyl-menu-dropdown">
          <div className="vinyl-menu-header">
            <span>Música de Fondo</span>
            <button className="btn-mute-toggle" onClick={toggleMute}>
              {estaSonando ? 'Pausar' : 'Reproducir'}
            </button>
          </div>

          <div className="vinyl-songs-list">
            {cancionesVisibles.map((song) => {
              const isSelected = cancionActual === song.src;

              return (
                <button
                  key={song.id}
                  className={`vinyl-song-item ${isSelected ? 'active' : ''}`}
                  onClick={() => cambiarCancionPrincipal(song.src)}
                >
                  <Music size={14} />
                  <span className="song-title">{song.titulo}</span>
                  {isSelected && <Check size={14} className="check-icon" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}