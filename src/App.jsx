import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { DIAS_DATA } from './data/diasData';
import VinylAudioPlayer from './components/VinylAudioPlayer';
import InteriorDeCaja from './components/InteriorDeCaja';
import './App.css';

// Configuración visual de las 31 cajas
const ESTILOS_CAJAS = [
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-stars', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-dark' },
  { size: 'span-1x2', color: 'box-color-dark', pattern: 'pattern-stars', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' },
  { size: 'span-2x1', color: 'box-color-deep', pattern: 'pattern-stars', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-dark', pattern: 'pattern-stars', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-dots', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-deep', pattern: 'pattern-dots', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-white', pattern: 'pattern-dots', ribbon: 'ribbon-blue', bowColor: '#25438d', numClass: 'num-dark' },
  { size: 'span-2x1', color: 'box-color-gold', pattern: 'pattern-stars', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' }, // Día 8
  { size: 'span-2x1', color: 'box-color-deep', pattern: 'pattern-dots', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-dots', ribbon: 'ribbon-dark', bowColor: '#162444', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-dark', pattern: 'pattern-dots', ribbon: 'ribbon-sky', bowColor: '#75a9e7', numClass: 'num-light' },
  { size: 'span-2x1', color: 'box-color-gold', pattern: 'pattern-stripes', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' }, // Día 12
  { size: 'span-1x1', color: 'box-color-white', pattern: 'pattern-stars', ribbon: 'ribbon-blue', bowColor: '#25438d', numClass: 'num-dark' },
  { size: 'span-1x1', color: 'box-color-deep', pattern: 'pattern-stripes', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' },
  { size: 'span-2x1', color: 'box-color-deep', pattern: 'pattern-stripes', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-white', pattern: 'pattern-stripes', ribbon: 'ribbon-dark', bowColor: '#162444', numClass: 'num-dark' },
  { size: 'span-2x1', color: 'box-color-dark', pattern: 'pattern-stripes', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-stripes', ribbon: 'ribbon-dark', bowColor: '#162444', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-white', pattern: 'pattern-stars', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-dark' },
  { size: 'span-1x1', color: 'box-color-dark', pattern: 'pattern-stripes', ribbon: 'ribbon-sky', bowColor: '#75a9e7', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-stars', ribbon: 'ribbon-dark', bowColor: '#162444', numClass: 'num-light' },
  { size: 'span-1x2', color: 'box-color-white', pattern: 'pattern-stripes', ribbon: 'ribbon-sky', bowColor: '#75a9e7', numClass: 'num-dark' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-stripes', ribbon: 'ribbon-dark', bowColor: '#162444', numClass: 'num-light' },
  { size: 'span-2x2', color: 'box-color-gold', pattern: 'pattern-stars', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' }, // Día 24
  { size: 'span-2x1', color: 'box-color-gold', pattern: 'pattern-dots', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' }, // Día 25
  { size: 'span-1x1', color: 'box-color-dark', pattern: 'pattern-stars', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-sky', pattern: 'pattern-dots', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-dark' },
  { size: 'span-1x1', color: 'box-color-white', pattern: 'pattern-stripes', ribbon: 'ribbon-blue', bowColor: '#25438d', numClass: 'num-dark' },
  { size: 'span-1x1', color: 'box-color-deep', pattern: 'pattern-stars', ribbon: 'ribbon-gold', bowColor: '#f59e0b', numClass: 'num-light' },
  { size: 'span-1x1', color: 'box-color-dark', pattern: 'pattern-stripes', ribbon: 'ribbon-sky', bowColor: '#75a9e7', numClass: 'num-light' },
  { size: 'span-2x2', color: 'box-color-gold', pattern: 'pattern-stars', ribbon: 'ribbon-white', bowColor: '#ffffff', numClass: 'num-light' }  // Día 31
];

const DIAS_ADVIENTO = DIAS_DATA.map((data, index) => ({
  ...data,
  ...(ESTILOS_CAJAS[index] || ESTILOS_CAJAS[0])
}));

export const CANCIONES_INFO = {
  3: { titulo: "Morfina (Día 3)", src: "/musica/morfina.mp3", miniatura: "/miniaturas/morfina.jpg" },
  4: { titulo: "Arcane (Día 4)", src: "/musica/Arcane.mp3", miniatura: "/miniaturas/arcane.jpg" },
  8: { titulo: "Beginning Middle End (Día 8)", src: "/musica/BeginningMiddleEnd.mp3", miniatura: "/miniaturas/BeginningMiddleEnd.jpeg" },
  23: { titulo: "Serendipity (Día 23)", src: "/musica/SERENDIPITY.mp3", miniatura: "/miniaturas/serendipity.jpg" },
  31: { titulo: "Electric Love (Día 31)", src: "/musica/electric_love.mp3", miniatura: "/miniaturas/electric_love.jpg" }
};

const SIMBOLOS_NIEVE = ['❄', '❅', '❆', '•'];
const PIEZAS_TETRIS = [
  { id: 1, span: 'col-span-2 row-span-1', delay: 0.1 },
  { id: 2, span: 'col-span-1 row-span-1', delay: 0.25 },
  { id: 3, span: 'col-span-3 row-span-1', delay: 0.4 },
  { id: 4, span: 'col-span-1 row-span-2', delay: 0.6 },
  { id: 5, span: 'col-span-2 row-span-1', delay: 0.75 },
  { id: 6, span: 'col-span-1 row-span-1', delay: 0.9 },
  { id: 7, span: 'col-span-2 row-span-1', delay: 1.05 },
  { id: 8, span: 'col-span-1 row-span-1', delay: 1.2 },
  { id: 9, span: 'col-span-3 row-span-1', delay: 1.35 },
  { id: 10, span: 'col-span-1 row-span-1', delay: 1.5 },
];

function FuegosArtificiales() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    const colors = ['#ff0055', '#00e5ff', '#ffbe0b', '#ff006e', '#8338ec', '#3a86ff', '#52b788', '#ffffff', '#ff70a6'];

    function createFirework() {
      const x = Math.random() * canvas.width;
      const y = Math.random() * (canvas.height * 0.55) + canvas.height * 0.1;
      const particleCount = 70 + Math.floor(Math.random() * 50);
      const baseColor = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const speed = Math.random() * 7 + 2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.014 + 0.007,
          color: Math.random() > 0.25 ? baseColor : colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 3.5 + 2.5
        });
      }
    }

    const fireworkInterval = setInterval(createFirework, 350);
    createFirework();

    function render() {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.globalCompositeOperation = 'lighter';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      clearInterval(fireworkInterval);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 99999
      }}
    />
  );
}

function Estrellita4Picos({ className }) {
  return (
    <svg className={`pastel-star ${className}`} viewBox="0 0 100 100" fill="none">
      <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" fill="#fff3b0" />
    </svg>
  );
}

function MoñoSVG({ fill }) {
  return (
    <svg className="bow-svg" viewBox="0 0 100 100" fill="none">
      <path d="M50 42 C30 15, 5 35, 38 52 Z" fill={fill} stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
      <path d="M50 42 C70 15, 95 35, 62 52 Z" fill={fill} stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
      <path d="M45 50 C30 75, 20 85, 30 90 C40 85, 45 70, 48 52 Z" fill={fill} />
      <path d="M55 50 C70 75, 80 85, 70 90 C60 85, 55 70, 52 52 Z" fill={fill} />
      <circle cx="50" cy="48" r="9" fill={fill} stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
    </svg>
  );
}

const reproducirAudio = (nombreArchivo, opciones = {}) => {
  const { volume = 1, fadeOutMs = 80 } = opciones;
  const audio = new Audio(`/audios/${nombreArchivo}`);
  audio.volume = volume;
  audio.currentTime = 0;
  audio.play().catch((err) => console.log("Error al reproducir audio:", err));

  audio.ontimeupdate = () => {
    if (audio.duration && audio.currentTime > 0) {
      const tiempoRestante = (audio.duration - audio.currentTime) * 1000;
      if (tiempoRestante <= fadeOutMs && !audio.fading) {
        audio.fading = true;
        const interval = 15;
        const step = audio.volume / (fadeOutMs / interval);
        const fadeInterval = setInterval(() => {
          if (audio.volume > step) {
            audio.volume -= step;
          } else {
            audio.volume = 0;
            clearInterval(fadeInterval);
          }
        }, interval);
      }
    }
  };
};

// CÁLCULO DE BLOQUEO POR DÍA
const calcularBloqueo = (diaRegalo) => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  let anioTarget = hoy.getFullYear();
  if (hoy.getMonth() > 11) {
    anioTarget += 1;
  }

  const fechaRegalo = new Date(anioTarget, 11, diaRegalo);
  fechaRegalo.setHours(0, 0, 0, 0);

  const diffTime = fechaRegalo.getTime() - hoy.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return {
    bloqueado: diffDays > 0,
    diasFaltantes: diffDays
  };
};

export default function App() {
  const [iniciarAnimacion, setIniciarAnimacion] = useState(false);
  const [mostrarFlashBlanco, setMostrarFlashBlanco] = useState(false);
  const [pantallaCompleta, setPantallaCompleta] = useState(false);

  const [faseNombreGaby, setFaseNombreGaby] = useState('esperando');

  const [cajaDesapareciendoGrilla, setCajaDesapareciendoGrilla] = useState(null); 
  const [cajaCentrada, setCajaCentrada] = useState(null); 
  const [estadoAbriendoLid, setEstadoAbriendoLid] = useState(false); 
  const [cajaAbiertaInterior, setCajaAbiertaInterior] = useState(null); 

  const [mostrarVinilo, setMostrarVinilo] = useState(false);
  const [pausarMainGlobal, setPausarMainGlobal] = useState(false);

  // PERSISTENCIA DE CAJAS QUE YA FUERON ABIERTAS
  const [cajasAbiertas, setCajasAbiertas] = useState(() => {
    try {
      const guardadas = localStorage.getItem('cajasAbiertas_gaby');
      return guardadas ? JSON.parse(guardadas) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('cajasAbiertas_gaby', JSON.stringify(cajasAbiertas));
    } catch (e) {
      console.error("Error guardando cajasAbiertas en localStorage:", e);
    }
  }, [cajasAbiertas]);

  // PERSISTENCIA DE CANCIONES DESBLOQUEADAS
  const [diasDesbloqueados, setDiasDesbloqueados] = useState(() => {
    try {
      const guardados = localStorage.getItem('diasDesbloqueados_gaby');
      return guardados ? JSON.parse(guardados) : [];
    } catch (e) {
      return [];
    }
  });

  const [cancionEspecialSeleccionada, setCancionEspecialSeleccionada] = useState(null);
  const [toastMensaje, setToastMensaje] = useState(null);
  const [mostrarFuegos, setMostrarFuegos] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('diasDesbloqueados_gaby', JSON.stringify(diasDesbloqueados));
    } catch (e) {
      console.error("Error guardando diasDesbloqueados en localStorage:", e);
    }
  }, [diasDesbloqueados]);

  const coposDeNieve = useMemo(() => {
    return Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      simbolo: SIMBOLOS_NIEVE[i % SIMBOLOS_NIEVE.length],
      left: Math.random() * 100,
      size: Math.random() * 18 + 10,
      duration: Math.random() * 6 + 5,
      delay: Math.random() * 5
    }));
  }, []);

  const handleAbrirPuerta = () => {
    if (iniciarAnimacion) return;
    reproducirAudio('AbrirPuerta.mp3', { fadeOutMs: 150 });
    setIniciarAnimacion(true);

    setTimeout(() => setMostrarFlashBlanco(true), 700);
    setTimeout(() => {
      setPantallaCompleta(true);
      window.scrollTo(0, 0);

      setFaseNombreGaby('tetrisFalling');

      PIEZAS_TETRIS.forEach((pieza) => {
        setTimeout(() => {
          reproducirAudio('pop.mp3', { fadeOutMs: 40 });
        }, (pieza.delay + 0.85) * 1000);
      });

      setTimeout(() => setFaseNombreGaby('solidBlock'), 2400);
      setTimeout(() => setFaseNombreGaby('tetrisWobble'), 2750);

      setTimeout(() => {
        setFaseNombreGaby('quebrando');
        reproducirAudio('NieveQuebrandose.mp3', { fadeOutMs: 120 });
      }, 3150);

      setTimeout(() => {
        setFaseNombreGaby('revelado');
        reproducirAudio('GabyAparecer.mp3', { fadeOutMs: 180 });

        setTimeout(() => {
          setMostrarVinilo(true);
        }, 1000);
      }, 3550);
    }, 1300);

    setTimeout(() => setMostrarFlashBlanco(false), 1800);
  };

  const seleccionarCajaGrilla = (item) => {
    if (cajaDesapareciendoGrilla || cajaCentrada || cajaAbiertaInterior) return;

    // VERIFICACIÓN DE BLOQUEO POR DÍA
    const { bloqueado, diasFaltantes } = calcularBloqueo(item.dia);

    if (bloqueado) {
      reproducirAudio('TapCaja.mp3', { fadeOutMs: 100 });
      const textoDias = diasFaltantes === 1 ? '1 día' : `${diasFaltantes} días`;
      setToastMensaje({
        titulo: "Lo siento amor, no che puede abrir hasta su día",
        subtitulo: `Faltan ${textoDias} para poderlo abrir amor`
      });
      setTimeout(() => setToastMensaje(null), 4500);
      return;
    }

    reproducirAudio('TapCaja.mp3', { fadeOutMs: 100 });
    setCajaDesapareciendoGrilla(item.dia);

    setTimeout(() => {
      setCajaCentrada(item);
    }, 220);
  };

  const destaparCajaCentrada = () => {
    if (estadoAbriendoLid) return;

    reproducirAudio('TapCaja.mp3', { fadeOutMs: 100 });
    setEstadoAbriendoLid(true);

    setTimeout(() => {
      setCajaAbiertaInterior(cajaCentrada);
      
      const diaNum = cajaCentrada.dia;

      // Registrar la caja como ABIERTA para restaurar su color original
      setCajasAbiertas(prev => prev.includes(diaNum) ? prev : [...prev, diaNum]);

      // Si el día contiene música, desbloquearla
      if (CANCIONES_INFO[diaNum] && !diasDesbloqueados.includes(diaNum)) {
        setDiasDesbloqueados(prev => [...prev, diaNum]);
        setToastMensaje({
          titulo: `🎵 ¡Nueva canción desbloqueada!`,
          subtitulo: `Se ha añadido "${CANCIONES_INFO[diaNum].titulo}" a tu reproductor de vinilo`
        });
        setTimeout(() => setToastMensaje(null), 4000);
      }

      setCajaCentrada(null);
      setCajaDesapareciendoGrilla(null);
      setEstadoAbriendoLid(false);

      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 }
      });
    }, 280);
  };

  const volverAGrilla = () => {
    setCajaAbiertaInterior(null);
    setCajaCentrada(null);
    setCajaDesapareciendoGrilla(null);
    setPausarMainGlobal(false);
  };

  const handleAudioStateChange = (isPlaying) => {
    if (isPlaying) {
      setPausarMainGlobal(true);
    } else {
      setPausarMainGlobal(false);
    }
  };

  const handleFinalizarCalendario = () => {
    setCajaAbiertaInterior(null);
    setCajaCentrada(null);
    setCajaDesapareciendoGrilla(null);
    setPausarMainGlobal(false);

    if (!cajasAbiertas.includes(31)) {
      setCajasAbiertas(prev => [...prev, 31]);
    }
    if (!diasDesbloqueados.includes(31)) {
      setDiasDesbloqueados(prev => [...prev, 31]);
    }

    setMostrarFuegos(true);
    setTimeout(() => {
      setMostrarFuegos(false);
    }, 10000);

    setCancionEspecialSeleccionada({
      ...CANCIONES_INFO[31],
      startTime: 50
    });
  };

  return (
    <div className="app-container">
      {/* CAPA DE FUEGOS ARTIFICIALES AL FINALIZAR EL DÍA 31 */}
      {mostrarFuegos && <FuegosArtificiales />}

      {/* NOTIFICACIÓN TOAST (BLOQUEO Y CANCIONES) */}
      <AnimatePresence>
        {toastMensaje && (
          <div className="toast-wrapper">
            <motion.div
              className="toast-notification"
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              {typeof toastMensaje === 'string' ? (
                <span>{toastMensaje}</span>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <strong style={{ fontSize: '0.96rem' }}>{toastMensaje.titulo}</strong>
                  <span style={{ fontSize: '0.86rem', opacity: 0.95 }}>{toastMensaje.subtitulo}</span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* VINILO SOLO VISIBLE DESPUÉS DE LA ANIMACIÓN DE GABY */}
      {mostrarVinilo && (
        <VinylAudioPlayer 
          pausarMainGlobal={pausarMainGlobal}
          diasDesbloqueados={diasDesbloqueados}
          cancionForzada={cancionEspecialSeleccionada}
        />
      )}

      {/* CAPA DE NIEVE */}
      <div className={`snow-container ${cajaAbiertaInterior ? 'paused' : ''}`}>
        {coposDeNieve.map((copo) => (
          <span
            key={copo.id}
            className="snowflake"
            style={{
              left: `${copo.left}%`,
              fontSize: `${copo.size}px`,
              animationDuration: `${copo.duration}s`,
              animationDelay: `${copo.delay}s`
            }}
          >
            {copo.simbolo}
          </span>
        ))}
      </div>

      {/* FLASH DE LUZ BLANCA */}
      <AnimatePresence>
        {mostrarFlashBlanco && (
          <motion.div
            style={{ position: 'fixed', inset: 0, backgroundColor: '#ffffff', zIndex: 2000, pointerEvents: 'none' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* 1. PUERTA EN ROJO NAVIDEÑO */}
      <AnimatePresence>
        {!pantallaCompleta && (
          <motion.div className="door-screen-overlay" exit={{ opacity: 0, transition: { duration: 0.3 } }}>
            <motion.div 
              className="wall-arch-frame"
              animate={iniciarAnimacion ? { scale: 4 } : { scale: 1 }}
              transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="door-inner-frame">
                <div className={`door-interior-light ${iniciarAnimacion ? 'visible' : ''}`} />

                <motion.div 
                  className="wood-door-leaf"
                  onClick={handleAbrirPuerta}
                  animate={iniciarAnimacion ? { rotateY: -115 } : { rotateY: 0 }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                >
                  <div className="arch-window">
                    <div className="window-glass-pattern" />
                  </div>

                  <div className="wood-plaque">
                    <p className="plaque-sub">PARA</p>
                    <h2 className="plaque-name">Gaby</h2>
                  </div>

                  <div className="panels-container">
                    <div className="center-panel-group">
                      <div className="carved-panel-vert" />
                      <div className="carved-panel-vert" />
                    </div>
                    <div className="carved-panel-bottom" />
                  </div>

                  <div className="brass-handle-horizontal">
                    <div className="handle-mount" />
                    <div className="handle-mount" />
                  </div>

                  <span className="click-hint">Toca para abrir</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. ENCABEZADO Y ANIMACIÓN TETRIS */}
      <header className="header">
        <div className="gaby-anim-container">
          {faseNombreGaby !== 'revelado' && faseNombreGaby !== 'esperando' && (
            <div className={`tetris-grid-container ${
              faseNombreGaby === 'solidBlock' || faseNombreGaby === 'tetrisWobble' || faseNombreGaby === 'quebrando' ? 'solid-block' : ''
            } ${faseNombreGaby === 'tetrisWobble' ? 'wobble' : ''}`}>
              
              {faseNombreGaby === 'quebrando' && (
                <div className="shatter-overlay">
                  <div className="shard shard-1" />
                  <div className="shard shard-2" />
                  <div className="shard shard-3" />
                  <div className="shard shard-4" />
                </div>
              )}

              {PIEZAS_TETRIS.map((pieza) => (
                <div 
                  key={pieza.id} 
                  className={`tetris-block ${pieza.span}`} 
                  style={{ animationDelay: `${pieza.delay}s` }} 
                />
              ))}
            </div>
          )}

          {faseNombreGaby === 'revelado' && (
            <>
              <Estrellita4Picos className="star-top-left" />
              <Estrellita4Picos className="star-bottom-right" />
              <Estrellita4Picos className="star-top-right" />
              <h1 className="gaby-revealed-text">Gaby</h1>
            </>
          )}

          {faseNombreGaby === 'esperando' && !pantallaCompleta && (
            <h1 className="gaby-revealed-text" style={{ opacity: 0 }}>Gaby</h1>
          )}
        </div>

        <p className="description">
          Este diciembre tendrás una sorpresita cada día con mucho amor en cada una
        </p>
        <span className="author">💝Con todo mi corazón de pollito🐤</span>
      </header>

      {/* CUADRÍCULA DE 31 REGALITOS */}
      <main className="grid-container">
        {DIAS_ADVIENTO.map((item) => {
          const estaActivaOEnMedio = cajaCentrada?.dia === item.dia || cajaDesapareciendoGrilla === item.dia;
          const estaAbierta = cajasAbiertas.includes(item.dia);

          return (
            <div key={item.dia} className={`gift-box-wrapper ${item.size}`}>
              <motion.div
                className={`gift-box-base ${item.color} ${item.pattern}`}
                onClick={() => seleccionarCajaGrilla(item)}
                animate={estaActivaOEnMedio ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, ease: "easeIn" }}
                style={{ 
                  pointerEvents: estaActivaOEnMedio ? 'none' : 'auto',
                  filter: estaAbierta ? 'brightness(1)' : 'brightness(0.65)',
                  transition: 'filter 0.3s ease, transform 0.2s ease'
                }}
              >
                <div className={`gift-box-lid-3d ${item.color} ${item.pattern}`}>
                  <div className={`ribbon-v ${item.ribbon}`} />
                  <div className={`ribbon-h ${item.ribbon}`} />
                  <MoñoSVG fill={item.bowColor} />
                  <span className={`day-number ${item.numClass}`}>{item.dia}</span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </main>

      {/* OVERLAY DE CAJA CENTRADA */}
      <AnimatePresence>
        {cajaCentrada && (
          <motion.div 
            className="focus-backdrop-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className={`centered-waiting-box ${!estadoAbriendoLid ? 'periodic-jump' : 'lid-opening'}`}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.175, 0.885, 0.32, 1.275] }}
              onClick={destaparCajaCentrada}
            >
              <div className="vibration-ring ring-1" />
              <div className="vibration-ring ring-2" />

              <div className={`gift-box-base ${cajaCentrada.color} ${cajaCentrada.pattern}`} style={{ filter: 'brightness(1)' }}>
                <div className="box-yellow-glow-overlay" />

                <div className={`gift-box-lid-3d ${cajaCentrada.color} ${cajaCentrada.pattern}`}>
                  <div className={`ribbon-v ${cajaCentrada.ribbon}`} />
                  <div className={`ribbon-h ${cajaCentrada.ribbon}`} />
                  <MoñoSVG fill={cajaCentrada.bowColor} />
                  <span className={`day-number ${cajaCentrada.numClass}`}>{cajaCentrada.dia}</span>
                </div>
              </div>
            </motion.div>

            <span className="focus-tap-hint">Toca la caja para destapar ✨</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PÁGINA INTERIOR DE CAJA */}
      <AnimatePresence>
        {cajaAbiertaInterior && (
          <InteriorDeCaja
            key="interior-caja-page"
            item={cajaAbiertaInterior}
            onVolver={volverAGrilla}
            onAudioStateChange={handleAudioStateChange}
            onFinalizarCalendario={handleFinalizarCalendario}
          />
        )}
      </AnimatePresence>
    </div>
  );
}