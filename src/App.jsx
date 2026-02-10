import React, { useState, useEffect } from 'react';
import { Sparkles, Flame, Heart, Crown, Star, Zap, Mic, MicOff } from 'lucide-react';
import './App.css';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false); // Empieza en false
  const [isVoiceOn, setIsVoiceOn] = useState(true);
  const [hasStarted, setHasStarted] = useState(false); // Nuevo estado

  const phrases = [
    { text: "CADA DÍA MÁS CULONA", icon: Flame, color: "#FF006E" },
    { text: "YO SOY SU IMPERIO, ESTÁ EN MI ESTATUS", icon: Crown, color: "#8338EC" },
    { text: "EN LA NOCHE SOY SU PLATO, SOY SU MENÚ", icon: Heart, color: "#FB5607" },
    { text: "PAPI, SABES CÓMO HACERME DE TRATAR", icon: Sparkles, color: "#FF006E" },
    { text: "QUE ESTÁ BUENÍSIMA, PERO YA LO SABÍA", icon: Star, color: "#FFBE0B" },
    { text: "ME REPORTO EN TU ZONA", icon: Zap, color: "#8338EC" },
    { text: "TE TENGO BIEN CLAVADO COMO UN TATTOO", icon: Heart, color: "#FF006E" },
    { text: "TODAS ESAS PERRAS YA SON LOWCLASS", icon: Crown, color: "#FB5607" },
    { text: "SÉ PAPI QUE TÚ ERES MUY CHULO", icon: Sparkles, color: "#8338EC" },
    { text: "Y LO PRENDEMOS HEAVY", icon: Flame, color: "#FF006E" },
    { text: "VIBRO ALTO SIEMPRE", icon: Zap, color: "#FFBE0B" },
    { text: "LA BEBÉ ES UNA BARBIE, BAD BITCH", icon: Crown, color: "#FF006E" }
  ];

  // Text-to-speech function
  const speakPhrase = (text) => {
    if (!isVoiceOn || !hasStarted) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    utterance.volume = 1.0;
    
    // Esperar un poquito para que se cancele el anterior
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 100);
  };

  // Función para iniciar todo
  const startExperience = () => {
    setHasStarted(true);
    setIsPlaying(true);
    speakPhrase(phrases[0].text);
  };

  useEffect(() => {
    if (isPlaying && hasStarted) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => {
          const newIndex = (prev + 1) % phrases.length;
          // Speak the new phrase
          setTimeout(() => speakPhrase(phrases[newIndex].text), 200);
          return newIndex;
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, hasStarted, phrases]);

  // Speak phrase when voice is turned on/off
  useEffect(() => {
    if (!isVoiceOn) {
      window.speechSynthesis.cancel();
    }
  }, [isVoiceOn]);

  const toggleVoice = () => {
    if (isVoiceOn) {
      window.speechSynthesis.cancel();
    }
    setIsVoiceOn(!isVoiceOn);
  };

  const Icon = phrases[activeIndex].icon;

  return (
    <div className="val-gyal-container">
      {/* Start Screen Overlay */}
      {!hasStarted && (
        <div className="start-overlay">
          <div className="start-content">
            <h1 className="start-title">VAL GYAL</h1>
            <p className="start-subtitle">💜 PARA VALERIA 💜</p>
            <button onClick={startExperience} className="start-button">
              🔥 EMPEZAR LA EXPERIENCIA 🔥
            </button>
            <p className="start-note">*Haz click para activar el audio*</p>
          </div>
        </div>
      )}

      {/* Control Button Fixed Position */}
      {hasStarted && (
        <div className="fixed-controls">
          <button onClick={toggleVoice} className="control-icon-button" title={isVoiceOn ? "Silenciar voz" : "Activar voz"}>
            {isVoiceOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </button>
        </div>
      )}
      {/* Animated Background */}
      <div className="background-layer">
        <div className="gradient-bg"></div>
        <div className="grid-bg"></div>
      </div>

      {/* Floating Particles */}
      <div className="particles-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`particle particle-${i % 2}`}
            style={{
              width: Math.random() * 10 + 5 + 'px',
              height: Math.random() * 10 + 5 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 15}s`
            }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        
        {/* Logo/Title */}
        <div className="header-section">
          <h1 className="main-title">VAL GYAL</h1>
          <div className="subtitle">
            <Flame className="subtitle-icon" />
            <span>QUEEN ENERGY ONLY</span>
            <Flame className="subtitle-icon" />
          </div>
        </div>

        {/* Main Display */}
        <div className="display-container">
          {/* Glow Effect */}
          <div 
            className="glow-effect"
            style={{
              background: `radial-gradient(circle, ${phrases[activeIndex].color} 0%, transparent 70%)`
            }}
          ></div>

          {/* Main Card */}
          <div 
            className="main-card"
            style={{
              borderColor: phrases[activeIndex].color,
              boxShadow: `0 0 60px ${phrases[activeIndex].color}80, inset 0 0 60px ${phrases[activeIndex].color}20`
            }}
          >
            {/* Icon Display */}
            <div className="icon-container">
              <div className="icon-wrapper">
                <Icon 
                  className="main-icon"
                  style={{ 
                    color: phrases[activeIndex].color,
                    filter: `drop-shadow(0 0 30px ${phrases[activeIndex].color})`
                  }}
                />
                <div 
                  className="icon-glow"
                  style={{ background: phrases[activeIndex].color }}
                ></div>
              </div>
            </div>

            {/* Phrase */}
            <div className="phrase-container">
              <p 
                className="phrase-text"
                style={{
                  color: phrases[activeIndex].color,
                  textShadow: `
                    0 0 10px ${phrases[activeIndex].color},
                    0 0 20px ${phrases[activeIndex].color},
                    0 0 40px ${phrases[activeIndex].color},
                    0 0 80px ${phrases[activeIndex].color}40
                  `
                }}
              >
                "{phrases[activeIndex].text}"
              </p>
            </div>

            {/* Progress Bar */}
            <div className="progress-container">
              <div 
                className={`progress-bar ${isPlaying ? 'playing' : ''}`}
                style={{
                  background: phrases[activeIndex].color,
                  boxShadow: `0 0 20px ${phrases[activeIndex].color}`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Phrase Grid */}
        <div className="phrase-grid">
          {phrases.map((phrase, index) => {
            const PhraseIcon = phrase.icon;
            return (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setIsPlaying(false);
                  speakPhrase(phrase.text); // Añadir aquí también
                  setTimeout(() => setIsPlaying(true), 100);
                }}
                className={`grid-button ${index === activeIndex ? 'active' : ''}`}
                style={{
                  background: index === activeIndex 
                    ? `${phrase.color}40` 
                    : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${index === activeIndex ? phrase.color : 'transparent'}`,
                  boxShadow: index === activeIndex 
                    ? `0 0 30px ${phrase.color}80` 
                    : 'none'
                }}
              >
                <PhraseIcon 
                  className="grid-icon"
                  style={{ 
                    color: index === activeIndex ? phrase.color : '#ffffff80',
                    filter: index === activeIndex ? `drop-shadow(0 0 10px ${phrase.color})` : 'none'
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Control Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="control-button"
        >
          {isPlaying ? '⏸ PAUSA' : '▶ PLAY'}
        </button>

        {/* Footer */}
        <div className="footer-section">
          <p className="footer-title">💜 VALERIA LA REINA 💜</p>
          <p className="footer-subtitle">VIVA LA GYAL GANG</p>
        </div>
      </div>
    </div>
  );
}