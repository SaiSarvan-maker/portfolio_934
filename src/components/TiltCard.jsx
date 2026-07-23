import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function TiltCard({ children, className = '', style = {}, cursorText = '' }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Calculate rotation angles (-8 deg to 8 deg)
    const rX = ((mouseY - height / 2) / (height / 2)) * -8;
    const rY = ((mouseX - width / 2) / (width / 2)) * 8;

    setRotateX(rX);
    setRotateY(rY);

    // Calculate spotlight percentage position
    const posX = (mouseX / width) * 100;
    const posY = (mouseY / height) * 100;
    setSpotlightPos({ x: posX, y: posY });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setSpotlightPos({ x: 50, y: 50 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorText}
      animate={{
        rotateX,
        rotateY,
        transition: { type: 'spring', stiffness: 300, damping: 20 }
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
        position: 'relative',
        ...style
      }}
      className={`studio-card studio-card-gold ${className}`}
    >
      {/* Dynamic Spotlight Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(400px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(229, 184, 105, 0.12), transparent 80%)`,
          pointerEvents: 'none',
          borderRadius: 'inherit',
          zIndex: 1
        }}
      />
      <div style={{ position: 'relative', zIndex: 2 }}>
        {children}
      </div>
    </motion.div>
  );
}
