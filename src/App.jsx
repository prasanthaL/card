import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Upload, Download, Sparkles, Wand2, Share2, Camera } from 'lucide-react';
import { toPng } from 'html-to-image';
import './App.css';

const HeartParticle = ({ x, y, size, delay, duration, repeat, color, onComplete }) => (
  <motion.div
    initial={{ y: '100vh', x: x, opacity: 0, scale: 0 }}
    animate={{ 
      y: '-20vh', 
      opacity: [0, 1, 1, 0],
      rotate: [0, 45, -45, 0],
      scale: [0.5, 1.2, 1, 0.8]
    }}
    transition={{ 
      duration: duration || 5, 
      delay, 
      ease: "easeInOut",
      repeat: repeat === false ? 0 : Infinity 
    }}
    onAnimationComplete={onComplete}
    className="heart-particle"
    style={{ left: x, color: color || '#ff4b5c', fontSize: size }}
  >
    <Heart fill={color || '#ff4b5c'} size={size} />
  </motion.div>
);

const HeartParticleExplosion = ({ x, y, size, color, delay, onComplete }) => (
  <motion.div
    initial={{ x, y, opacity: 0, scale: 0 }}
    animate={{ 
      x: x + (Math.random() - 0.5) * 400,
      y: y - 400 - Math.random() * 200,
      opacity: [0, 1, 0],
      scale: [0, 1.5, 0.5],
      rotate: [0, 180, 360]
    }}
    transition={{ duration: 2, delay, ease: "easeOut" }}
    onAnimationComplete={onComplete}
    className="heart-particle"
    style={{ position: 'fixed', color, zIndex: 1000 }}
  >
    <Heart fill={color} size={size} />
  </motion.div>
);

function App() {
  const [name, setName] = useState('Saanji');
  const [message, setMessage] = useState('My heart beats only for you, every single day.');
  const [image, setImage] = useState(null);
  const [hearts, setHearts] = useState([]);
  const [explosionHearts, setExplosionHearts] = useState([]);
  const cardRef = useRef(null);

  useEffect(() => {
    // Generate initial floating hearts
    const initialHearts = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: `${Math.random() * 100}vw`,
      size: Math.random() * 20 + 20,
      delay: Math.random() * 5
    }));
    setHearts(initialHearts);
  }, []);

  const triggerExplosion = () => {
    const newExplosion = Array.from({ length: 25 }).map((_, i) => ({
      id: Date.now() + i,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      size: Math.random() * 30 + 10,
      color: ['#ff4b5c', '#ff708d', '#ff9a9e'][Math.floor(Math.random() * 3)],
      delay: Math.random() * 0.2
    }));
    setExplosionHearts(newExplosion);
    setTimeout(() => setExplosionHearts([]), 3000);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadCard = () => {
    if (cardRef.current === null) return;
    
    triggerExplosion();

    toPng(cardRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: '#ff9a9e' })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `love-card-for-${name.toLowerCase().replace(/\s+/g, '-')}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  };

  const autoGenerateMessage = () => {
    const messages = [
      "You are the best thing that ever happened to me.",
      "My love for you grows stronger with every passing second.",
      "Forever is a long time, but I wouldn't mind spending it by your side.",
      "In your smile, I see something more beautiful than the stars.",
      "You make my world shine brighter than a thousand suns."
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMsg);
  };

  return (
    <div className="love-app">
      {/* Dynamic Background Hearts */}
      <div className="background-hearts" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: -1 }}>
        {hearts.map(h => (
          <HeartParticle key={h.id} {...h} />
        ))}
      </div>

      {/* Explosion Hearts */}
      <AnimatePresence>
        {explosionHearts.map(h => (
          <HeartParticleExplosion key={h.id} {...h} />
        ))}
      </AnimatePresence>

      <header className="title-section">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Eternal Love Card
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Create a personalized romantic masterpiece for your special someone
        </motion.p>
      </header>

      <main className="main-content">
        {/* Preview Section */}
        <section className="preview-card-container">
          <motion.div 
            ref={cardRef}
            className="preview-card"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="image-area">
              {image ? (
                <img src={image} alt="Uploaded" />
              ) : (
                <div className="placeholder">
                  <Camera size={64} className="placeholder-icon" />
                  <p style={{ color: '#ff4b5c', fontWeight: 600, marginTop: '10px' }}>No Photo Yet</p>
                </div>
              )}
            </div>
            <div className="card-content">
              <motion.h2
                key={name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                For {name || 'Someone Special'}
              </motion.h2>
              <motion.p
                key={message}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                "{message}"
              </motion.p>
              <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <Heart fill="#ff4b5c" size={20} color="#ff4b5c" />
                <Heart fill="#ff4b5c" size={24} color="#ff4b5c" />
                <Heart fill="#ff4b5c" size={20} color="#ff4b5c" />
              </div>
            </div>
          </motion.div>
          
          <div style={{ position: 'absolute', top: -10, right: -10 }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles color="#ffd700" size={32} />
            </motion.div>
          </div>
        </section>

        {/* Controls Section */}
        <section className="controls-panel">
          <div className="input-group">
            <label>Recipient's Name</label>
            <input 
              type="text" 
              placeholder="e.g. Saanji" 
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Your Message</label>
            <textarea 
              rows="3" 
              placeholder="Write something sweet..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ resize: 'none' }}
            />
            <button className="button-secondary" onClick={autoGenerateMessage} style={{ padding: '8px', marginTop: '4px', fontSize: '0.8rem' }}>
              <Wand2 size={16} /> AI Suggest Message
            </button>
          </div>

          <div className="input-group">
            <label>Upload Photo</label>
            <label className="button-secondary" style={{ cursor: 'pointer' }}>
              <Upload size={18} /> Choose a Photo
              <input type="file" hidden onChange={handleImageUpload} accept="image/*" />
            </label>
          </div>

          <button className="button-primary" onClick={downloadCard}>
            <Download size={20} /> Generate & Save Card
          </button>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button className="button-secondary" style={{ flex: 1, borderColor: '#4a90e2', color: '#4a90e2' }}>
              <Share2 size={16} /> Share
            </button>
          </div>
        </section>
      </main>
      
      <footer style={{ marginTop: 'auto', padding: '2rem', color: '#fff', opacity: 0.8, fontSize: '0.9rem' }}>
        Made with Love & Magic ✨
      </footer>
    </div>
  );
}

export default App;
