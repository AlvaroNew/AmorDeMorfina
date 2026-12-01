import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Play, Pause, Music, Download } from 'lucide-react';
import confetti from 'canvas-confetti';
import './InteriorDeCaja.css';

// CORAZÓN BICOLOR (CELESTE IZQUIERDA / AZUL OSCURO DERECHA)
function CorazonBicolor({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <defs>
        <linearGradient id="bicolorGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="50%" stopColor="#75a9e7" />
          <stop offset="50%" stopColor="#25438d" />
        </linearGradient>
      </defs>
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        fill="url(#bicolorGradient)"
      />
    </svg>
  );
}

// ESTRELLITA DE 4 PICOS PARA BRILLOS (DÍA 12)
function Estrellita4Picos({ className }) {
  return (
    <svg className={`pastel-star ${className}`} viewBox="0 0 100 100" fill="none">
      <path d="M50 0 C50 35, 65 50, 100 50 C65 50, 50 65, 50 100 C50 65, 35 50, 0 50 C35 50, 50 35, 50 0 Z" fill="#fff3b0" />
    </svg>
  );
}

// DÍA 9: PELOTA REBOTADORA
function PelotaRebotadora({ onCompletado }) {
  const boxRef = useRef(null);
  const [choquesRestantes, setChoquesRestantes] = useState(9);
  const [colorActual, setColorActual] = useState('#ef4444');
  const [desvaneciendo, setDesvaneciendo] = useState(false);
  const [lanzamientoHabilitado, setLanzamientoHabilitado] = useState(false);

  const posRef = useRef({ x: 135, y: 75, vx: 0, vy: 0 });
  const fueLanzadaRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, time: 0 });
  const colores = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#e11d48'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setLanzamientoHabilitado(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let animId;
    const radius = 22;

    const update = () => {
      const box = boxRef.current;
      if (!box || desvaneciendo) return;

      if (!isDraggingRef.current && fueLanzadaRef.current) {
        const w = box.clientWidth || 280;
        const h = box.clientHeight || 150;

        let { x, y, vx, vy } = posRef.current;
        x += vx;
        y += vy;

        let collided = false;

        if (x - radius <= 0) {
          x = radius;
          vx = -vx;
          collided = true;
        } else if (x + radius >= w) {
          x = w - radius;
          vx = -vx;
          collided = true;
        }

        if (y - radius <= 0) {
          y = radius;
          vy = -vy;
          collided = true;
        } else if (y + radius >= h) {
          y = h - radius;
          vy = -vy;
          collided = true;
        }

        posRef.current = { x, y, vx, vy };

        const ballEl = box.querySelector('.bouncing-ball');
        if (ballEl) {
          ballEl.style.transform = `translate3d(${x - radius}px, ${y - radius}px, 0)`;
        }

        if (collided) {
          setChoquesRestantes((prev) => {
            if (prev <= 1) {
              setDesvaneciendo(true);
              setTimeout(() => {
                onCompletado();
              }, 450);
              return 0;
            }
            const nextVal = prev - 1;
            setColorActual(colores[9 - nextVal] || colores[Math.floor(Math.random() * colores.length)]);
            return nextVal;
          });
        }
      }

      animId = requestAnimationFrame(update);
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [desvaneciendo, onCompletado]);

  const handlePointerDown = (e) => {
    if (!lanzamientoHabilitado) return;
    isDraggingRef.current = true;
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    dragStartRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      lastX: e.clientX,
      lastY: e.clientY,
      time: Date.now()
    };
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current || !lanzamientoHabilitado) return;
    const box = boxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const radius = 22;
    const x = Math.max(radius, Math.min(box.clientWidth - radius, e.clientX - rect.left));
    const y = Math.max(radius, Math.min(box.clientHeight - radius, e.clientY - rect.top));

    const now = Date.now();
    const dt = Math.max(1, now - dragStartRef.current.time);
    const vx = ((e.clientX - dragStartRef.current.lastX) / dt) * 4.5;
    const vy = ((e.clientY - dragStartRef.current.lastY) / dt) * 4.5;

    posRef.current = { x, y, vx: vx || posRef.current.vx, vy: vy || posRef.current.vy };
    dragStartRef.current.lastX = e.clientX;
    dragStartRef.current.lastY = e.clientY;
    dragStartRef.current.time = now;

    const ballEl = box.querySelector('.bouncing-ball');
    if (ballEl) {
      ballEl.style.transform = `translate3d(${x - radius}px, ${y - radius}px, 0)`;
    }
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    fueLanzadaRef.current = true;

    let { vx, vy } = posRef.current;
    const speed = Math.hypot(vx, vy);

    if (speed < 3) {
      posRef.current.vx = (vx < 0 ? -1 : 1) * 3.8;
      posRef.current.vy = (vy < 0 ? -1 : 1) * 3.2;
    } else {
      const maxSpeed = 5.5;
      if (speed > maxSpeed) {
        posRef.current.vx = (vx / speed) * maxSpeed;
        posRef.current.vy = (vy / speed) * maxSpeed;
      }
    }
  };

  return (
    <div className={`pelota-game-box ${desvaneciendo ? 'fade-out-ball' : ''}`}>
      <p className="minigame-hint">
        {lanzamientoHabilitado ? "agarrala y chocala contra las paredes" : "Prepárate..."}
      </p>
      <div 
        ref={boxRef} 
        className="pelota-bounce-area"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div 
          className={`bouncing-ball ${!lanzamientoHabilitado ? 'ball-locked' : ''}`}
          onPointerDown={handlePointerDown}
          style={{ 
            backgroundColor: colorActual,
            opacity: lanzamientoHabilitado ? 1 : 0.65,
            cursor: lanzamientoHabilitado ? 'grab' : 'wait'
          }}
        >
          <span>{choquesRestantes}</span>
        </div>
      </div>
    </div>
  );
}

// DÍA 11: MECANISMO DE CANDADO 11:11
function Candado1111({ onCompletado }) {
  const [digits, setDigits] = useState([0, 8, 3, 5]);
  const [exito, setExito] = useState(false);
  const [desvaneciendo, setDesvaneciendo] = useState(false);
  const [habilitado, setHabilitado] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHabilitado(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const cambiarDigit = (index, delta) => {
    if (exito || !habilitado) return;
    setDigits(prev => {
      const copy = [...prev];
      copy[index] = (copy[index] + delta + 10) % 10;
      return copy;
    });
  };

  useEffect(() => {
    if (!exito && digits.every(d => d === 1)) {
      setExito(true);
    }
  }, [digits, exito]);

  const handlePresioname = () => {
    setDesvaneciendo(true);
    setTimeout(() => {
      onCompletado();
    }, 450);
  };

  return (
    <div className={`candado-wrapper ${exito ? 'candado-exito' : ''} ${desvaneciendo ? 'fade-out-candado' : ''}`}>
      <p className="minigame-hint">
        {habilitado ? "Hora específica donde se pide un deseo" : "Prepárate..."}
      </p>
      <div className="candado-display">
        <div className="digit-wheel">
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(0, 1)} disabled={!habilitado || exito}>▲</button>
          <span className="digit-val">{digits[0]}</span>
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(0, -1)} disabled={!habilitado || exito}>▼</button>
        </div>
        <div className="digit-wheel">
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(1, 1)} disabled={!habilitado || exito}>▲</button>
          <span className="digit-val">{digits[1]}</span>
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(1, -1)} disabled={!habilitado || exito}>▼</button>
        </div>
        <span className="digit-colon">:</span>
        <div className="digit-wheel">
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(2, 1)} disabled={!habilitado || exito}>▲</button>
          <span className="digit-val">{digits[2]}</span>
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(2, -1)} disabled={!habilitado || exito}>▼</button>
        </div>
        <div className="digit-wheel">
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(3, 1)} disabled={!habilitado || exito}>▲</button>
          <span className="digit-val">{digits[3]}</span>
          <button className="btn-digit-arrow" onClick={() => cambiarDigit(3, -1)} disabled={!habilitado || exito}>▼</button>
        </div>
      </div>
      {exito && (
        <motion.div 
          className="candado-success-box"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="candado-success-text">✨ 11:11 - ¡Deseo Concedido! ✨</p>
          <motion.button 
            className="btn-presioname" 
            onClick={handlePresioname}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
          >
            presioname
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}

// DÍA 12: PASTEL CON 20 VELAS REALES
function PastelCumpleanos({ onCompletado }) {
  const [toques, setToques] = useState(20);
  const [apago, setApago] = useState(false);
  const lastTouchRef = useRef(0);

  const registrarToque = () => {
    if (apago) return;
    setToques(prev => {
      const next = prev - 1;
      if (next <= 0) {
        setApago(true);
        setTimeout(() => {
          onCompletado();
        }, 500);
        return 0;
      }
      return next;
    });
  };

  const handlePointerMove = () => {
    if (apago) return;
    const now = Date.now();
    if (now - lastTouchRef.current > 65) {
      lastTouchRef.current = now;
      registrarToque();
    }
  };

  const velasApagadasCount = 20 - toques;

  return (
    <div 
      className={`pastel-container ${apago ? 'fade-out-pastel' : ''}`}
      onClick={registrarToque}
      onPointerMove={handlePointerMove}
    >
      <p className="minigame-hint">Toca la pantalla o desliza para apagar las velas ({toques})</p>

      <div className="cake-illustration">
        <div className="candles-grid-20">
          {Array.from({ length: 20 }).map((_, idx) => (
            <div key={idx} className="candle-item-small">
              <div className={`flame-small ${idx < velasApagadasCount ? 'off' : ''}`} />
              <div className="candle-stick-small" />
            </div>
          ))}
        </div>
        <div className="cake-body-decor">🎂</div>
      </div>
    </div>
  );
}

// DÍA 13: CORAZÓN RCP
function CorazonRCP({ onCompletado }) {
  const [toques, setToques] = useState(0);
  const [latiaAuto, setLatiaAuto] = useState(false);

  const handleTap = () => {
    if (latiaAuto) return;
    const n = toques + 1;
    setToques(n);
    if (n >= 5) {
      setLatiaAuto(true);
      setTimeout(() => {
        onCompletado();
      }, 2500);
    }
  };

  return (
    <div className="rcp-container">
      {!latiaAuto && (
        <p className="minigame-hint">
          Presiona el corazón para revivirlo ({5 - toques})
        </p>
      )}
      <div 
        className={`rcp-heart-box ${latiaAuto ? 'beating-fast' : 'beating-tap'}`}
        onClick={handleTap}
      >
        <Heart size={80} color="#dc2626" fill="#ef4444" />
      </div>
    </div>
  );
}

// RASPA Y GANA
function RaspaYGana({ premio }) {
  const canvasRef = useRef(null);
  const [estaRaspando, setEstaRaspando] = useState(false);
  const [completado, setCompletado] = useState(false);

  const inicializarCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const width = canvas.width = 300;
    const height = canvas.height = 140;

    ctx.globalCompositeOperation = 'source-over';
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#f59e0b');
    gradient.addColorStop(0.5, '#fef08a');
    gradient.addColorStop(1, '#d97706');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#4a2c11';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ ¡Raspa aquí para descubrir! 🪙', width / 2, height / 2);
    setCompletado(false);
  };

  useEffect(() => {
    inicializarCanvas();
  }, []);

  const verificarPorcentajeRascado = () => {
    const canvas = canvasRef.current;
    if (!canvas || completado) return;
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentes = 0;
    const totalPixels = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 16) {
      if (pixels[i] === 0) transparentes += 4;
    }

    const porcentaje = (transparentes / totalPixels) * 100;
    if (porcentaje >= 96) {
      setCompletado(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const raspar = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || completado) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const x = (clientX - rect.left) * (canvas.width / rect.width);
    const y = (clientY - rect.top) * (canvas.height / rect.height);

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    verificarPorcentajeRascado();
  };

  const descargarCuponPNG = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 460;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fffbeb';
    ctx.fillRect(0, 0, 720, 460);

    const cardX = 30;
    const cardY = 30;
    const cardW = 660;
    const cardH = 400;
    const radius = 26;

    ctx.save();
    ctx.shadowColor = 'rgba(124, 74, 39, 0.12)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, radius);
    ctx.fill();
    ctx.restore();

    const innerX = cardX + 16;
    const innerY = cardY + 16;
    const innerW = cardW - 32;
    const innerH = cardH - 32;

    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(innerX, innerY, innerW, innerH, radius - 8);
    ctx.stroke();

    ctx.save();
    const dibHoja = (x, y, scaleX = 1, rot = 0, opacity = 0.14) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.scale(scaleX, 1);
      ctx.fillStyle = `rgba(180, 83, 9, ${opacity})`;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(10, -6, 20, 0);
      ctx.quadraticCurveTo(10, 14, 0, 0);
      ctx.fill();
      ctx.restore();
    };

    for (let i = 0; i < 4; i++) {
      dibHoja(innerX + 20 + (i * 24), innerY + 8, 1, 0.2, 0.15);
      dibHoja(innerX + innerW - 20 - (i * 24), innerY + 8, -1, -0.2, 0.15);
      dibHoja(innerX + 30 + (i * 26), innerY + innerH - 10, 1, -0.3, 0.14);
      dibHoja(innerX + innerW - 30 - (i * 26), innerY + innerH - 10, -1, 0.3, 0.14);
    }
    ctx.restore();

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🎁 Cupón Especial para mi persona especial 🎁', 360, 105);

    const textoMostrar = premio === "Vale por tu postre favorito pagado por mí." ? "Chocolatitos blancos" : premio;
    
    ctx.fillStyle = '#4a2c11';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const words = textoMostrar.split(' ');
    let fontSize = 24;
    ctx.font = `bold ${fontSize}px Georgia, serif`;

    let lines = [];
    let currentLine = '';
    const maxLineWidth = 560;

    for (let i = 0; i < words.length; i++) {
      const testLine = currentLine ? `${currentLine} ${words[i]}` : words[i];
      if (ctx.measureText(testLine).width > maxLineWidth) {
        lines.push(currentLine);
        currentLine = words[i];
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine);

    if (lines.length > 2) {
      fontSize = 20;
      ctx.font = `bold ${fontSize}px Georgia, serif`;
    }

    const lineHeight = fontSize * 1.35;
    const startY = 200 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((lineText, idx) => {
      ctx.fillText(lineText, 360, startY + (idx * lineHeight));
    });

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#7c4a27';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Válido por forever alone', 360, 280);

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('Caduca: Never', 360, 320);

    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('Para: Mi Gaby  |  De: Tu negrito sambumbito', 360, 365);

    const link = document.createElement('a');
    link.download = 'Cupon_Especial_Gaby.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const textoWeb = premio === "Vale por tu postre favorito pagado por mí." ? "Chocolatitos blancos" : premio;

  return (
    <div className="scratch-card-wrapper">
      <div className={`scratch-content-behind ${completado ? 'shimmer-active' : ''}`}>
        <span className="scratch-coupon-tag">Cupón válido para:</span>
        <p className="scratch-reward-text">{textoWeb}</p>
      </div>

      {!completado && (
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onMouseDown={() => setEstaRaspando(true)}
          onMouseUp={() => setEstaRaspando(false)}
          onMouseMove={(e) => estaRaspando && raspar(e)}
          onTouchStart={() => setEstaRaspando(true)}
          onTouchEnd={() => setEstaRaspando(false)}
          onTouchMove={(e) => estaRaspando && raspar(e)}
        />
      )}

      {completado && (
        <button className="btn-download-icon-only" onClick={descargarCuponPNG} title="Descargar Cupón">
          <Download size={22} />
        </button>
      )}
    </div>
  );
}

function ReproductorDia({ src, titulo, miniatura, onPlayStateChange }) {
  const audioRef = useRef(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [duracion, setDuracion] = useState(0);
  const [tiempoActual, setTiempoActual] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const alCargarMetadata = () => setDuracion(audio.duration || 0);
    const alActualizarTiempo = () => setTiempoActual(audio.currentTime || 0);
    const alTerminar = () => {
      setReproduciendo(false);
      if (onPlayStateChange) onPlayStateChange(false);
    };

    audio.addEventListener('loadedmetadata', alCargarMetadata);
    audio.addEventListener('timeupdate', alActualizarTiempo);
    audio.addEventListener('ended', alTerminar);

    return () => {
      audio.removeEventListener('loadedmetadata', alCargarMetadata);
      audio.removeEventListener('timeupdate', alActualizarTiempo);
      audio.removeEventListener('ended', alTerminar);
    };
  }, [onPlayStateChange]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (reproduciendo) {
      audio.pause();
      setReproduciendo(false);
      if (onPlayStateChange) onPlayStateChange(false);
    } else {
      audio.volume = 1;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setReproduciendo(true);
            if (onPlayStateChange) onPlayStateChange(true);
          })
          .catch((err) => console.log("Error al reproducir audio del día:", err));
      }
    }
  };

  const cambiarTiempo = (e) => {
    const audio = audioRef.current;
    const nuevo = parseFloat(e.target.value);
    if (audio) {
      audio.currentTime = nuevo;
      setTiempoActual(nuevo);
    }
  };

  const formatearTiempo = (s) => {
    if (isNaN(s)) return "00:00";
    const min = Math.floor(s / 60);
    const seg = Math.floor(s % 60);
    return `${min < 10 ? '0' : ''}${min}:${seg < 10 ? '0' : ''}${seg}`;
  };

  const nombreCancion = titulo ? titulo.replace(/ \(Día \d+\)/, '') : "Canción Especial";

  return (
    <div className="music-player-card">
      <audio ref={audioRef} src={src} preload="auto" />

      <div className={`vinyl-disc-container ${reproduciendo ? 'spinning' : ''}`}>
        <div className="vinyl-grooves" />
        <div className="vinyl-center-label">
          {miniatura ? (
            <img src={miniatura} alt={titulo || "Portada"} className="vinyl-cover-img" />
          ) : (
            <Music size={28} color="#ffffff" />
          )}
        </div>
      </div>

      <div className="player-info">
        <span className="player-track-tag">{nombreCancion}</span>
      </div>

      <div className="scrubber-container">
        <input
          type="range"
          className="audio-scrubber"
          min="0"
          max={duracion || 100}
          step="0.1"
          value={tiempoActual}
          onChange={cambiarTiempo}
        />
        <div className="time-display-row">
          <span>{formatearTiempo(tiempoActual)}</span>
          <span>{formatearTiempo(duracion)}</span>
        </div>
      </div>

      <button className="btn-play-pause" onClick={togglePlay}>
        {reproduciendo ? <Pause size={26} fill="#ffffff" /> : <Play size={26} fill="#ffffff" style={{ marginLeft: 3 }} />}
      </button>
    </div>
  );
}

export default function InteriorDeCaja({ item, onVolver, onAudioStateChange, onFinalizarCalendario }) {
  const containerRef = useRef(null);
  
  // Estados para Mini-juegos
  const [toquesDia7, setToquesDia7] = useState(0);
  const [completadoDia9, setCompletadoDia9] = useState(false);
  const [completadoDia11, setCompletadoDia11] = useState(false);
  const [completadoDia12, setCompletadoDia12] = useState(false);
  const [completadoDia13, setCompletadoDia13] = useState(false);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    setToquesDia7(0);
    setCompletadoDia9(false);
    setCompletadoDia11(false);
    setCompletadoDia12(false);
    setCompletadoDia13(false);
  }, [item]);

  if (!item) return null;

  const handleAudioState = (isPlaying) => {
    if (onAudioStateChange) onAudioStateChange(isPlaying);
  };

  const handleFinPorAhora = () => {
    // 1. Explosión masiva de confeti
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    // 2. Redirección y activación de fuegos artificiales + Electric Love en pantalla principal
    setTimeout(() => {
      if (onFinalizarCalendario) {
        onFinalizarCalendario();
      } else {
        onVolver();
      }
    }, 1200);
  };

  const esSoloTextoYMusica = item.musica && !item.imagen && !item.video;

  return (
    <motion.div 
      ref={containerRef}
      className="interior-caja-fullscreen"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <button className="btn-back-top-left" onClick={() => {
        handleAudioState(false);
        onVolver();
      }}>
        <ArrowLeft size={18} /> Volver
      </button>

      <div className="interior-caja-wrapper">
        <span className="interior-badge-adornment">✨ Día {item.dia} ✨</span>
        
        {item.esEspecial && <h2 className="interior-title">{item.titulo}</h2>}

        <div className="interior-card-container">
          
          {/* ICONOS DE CORAZÓN PARA DÍAS DESTACADOS */}
          {item.dia === 8 ? (
            <div className="interior-icon-wrapper" style={{ margin: '8px 0 16px 0' }}>
              <CorazonBicolor size={54} />
            </div>
          ) : (item.dia === 7 || item.dia === 9) ? (
            <div className="interior-icon-wrapper">
              <Heart size={44} color="#d97706" fill="#f59e0b" />
            </div>
          ) : null}

          {/* REPRODUCTOR SUPERIOR SI SOLO ES TEXTO Y MÚSICA */}
          {esSoloTextoYMusica && (
            <ReproductorDia 
              src={item.musica} 
              titulo={item.titulo}
              miniatura={item.miniatura}
              onPlayStateChange={handleAudioState}
            />
          )}

          {/* 1. VIDEO (ARRIBA DEL TEXTO) */}
          {item.video && (
            <div className="video-wrapper-christmas">
              <video src={item.video} controls className="video-element-christmas" />
            </div>
          )}

          {/* 2. IMAGEN (ARRIBA DEL TEXTO) */}
          {item.imagen && !item.video && (
            <div className="media-container">
              <img src={item.imagen} alt={`Día ${item.dia}`} className="media-element" />
            </div>
          )}

          {/* 3. MINI-JUEGOS O TEXTOS DEL MENSAJE */}
          {item.dia === 7 ? (
            toquesDia7 < 7 ? (
              <div className="minigame-container">
                <motion.button 
                  className="btn-minigame-tap"
                  onClick={() => setToquesDia7(prev => prev + 1)}
                  whileTap={{ scale: 0.88 }}
                >
                  <Heart size={24} fill="#ffffff" />
                  <span>Toca el botón</span>
                </motion.button>
              </div>
            ) : (
              <motion.p 
                className="interior-message-text"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {item.mensaje}
              </motion.p>
            )
          ) : item.dia === 9 ? (
            !completadoDia9 ? (
              <PelotaRebotadora onCompletado={() => setCompletadoDia9(true)} />
            ) : (
              <motion.p 
                className="interior-message-text"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                {item.mensaje}
              </motion.p>
            )
          ) : item.dia === 11 ? (
            !completadoDia11 ? (
              <Candado1111 onCompletado={() => setCompletadoDia11(true)} />
            ) : (
              <motion.p 
                className="interior-message-text"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {item.mensaje}
              </motion.p>
            )
          ) : item.dia === 12 ? (
            !completadoDia12 ? (
              <PastelCumpleanos onCompletado={() => setCompletadoDia12(true)} />
            ) : (
              <motion.div 
                className="bday-sparkle-text-box"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <Estrellita4Picos className="star-bday star-1" />
                <Estrellita4Picos className="star-bday star-2" />
                <Estrellita4Picos className="star-bday star-3" />
                <p className="interior-message-text bday-text-sparkling">{item.mensaje}</p>
              </motion.div>
            )
          ) : item.dia === 13 ? (
            !completadoDia13 ? (
              <CorazonRCP onCompletado={() => setCompletadoDia13(true)} />
            ) : (
              <motion.p 
                className="interior-message-text"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {item.mensaje}
              </motion.p>
            )
          ) : item.dia === 3 ? (
            <>
              <p className="interior-message-text">{item.mensaje}</p>
              <p className="interior-message-text extra-morfina-text">
                Que nuestro amor suene como <span className="text-gaby-blue">morfina</span>
              </p>
            </>
          ) : item.dia === 20 ? (
            <p className="interior-message-text">
              Un día como hoy, me llevaste nuestra primera <span className="text-canada-green">Canada Dry</span>, y las guardo con mucho cariño, son otro recuerdo muy valioso que tengo de tí
            </p>
          ) : item.dia === 26 ? (
            /* DÍA 26: TEXTO CON COLORES EN ROJO Y CELESTE */
            <p className="interior-message-text">
              Otro día como hoy, fue nuestra primera vez jugando lobox, y has demostrado ser toda una mera mera, la mejor, la number one, la mera tuanini de las tuanini vitrini{"\n\n"}
              Desde el <span className="text-calamar-red">Juego del calamar</span> hasta ir de <span className="text-fashion-blue">Fashion</span>, he disfrutado todos los jueguitos contigo, y quiero que los sigamos disfrutando chempre{"\n\n"}
              Tambien es cuando comenzaste a ir al gym mi amor, admiro tu constancia, disciplina y fuerza, quiero ser como tú para estas fechas y mejorar a tu ladito{"\n\n"}
              Tii amoooo mi tuaniniiiiiiiiiiiiiii
            </p>
          ) : item.dia === 31 ? (
            /* DÍA 31: TEXTO COMPLETO Y BOTÓN DE FIN */
            <>
              <p className="interior-message-text">{item.mensaje}</p>
              <div className="dia31-fin-wrapper">
                <motion.button 
                  className="btn-fin-por-ahora"
                  onClick={handleFinPorAhora}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                >
                  Fin... por ahora ✨
                </motion.button>
              </div>
            </>
          ) : (
            <p className="interior-message-text">{item.mensaje}</p>
          )}

          {/* REPRODUCTOR INFERIOR SI TIENE MÚSICA Y ADEMÁS VIDEO/IMAGEN */}
          {item.musica && !esSoloTextoYMusica && (
            <ReproductorDia 
              src={item.musica} 
              titulo={item.titulo}
              miniatura={item.miniatura}
              onPlayStateChange={handleAudioState}
            />
          )}

          {/* 4. CUPÓN DE RASPA Y GANA */}
          {item.cupon && (
            <RaspaYGana premio={item.cupon} />
          )}
        </div>

        <span className="interior-footer-tag">
          Para ti al infinito y mas allá
        </span>
      </div>
    </motion.div>
  );
}