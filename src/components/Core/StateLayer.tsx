import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Theme } from '../../styles/theme';

interface StateLayerProps {
  color?: string;
  opacityHover?: number;
  opacityPress?: number;
}

export const StateLayer: React.FC<StateLayerProps> = ({
  color = Theme.Color.Base.Content[1],
  opacityHover = 0.1,
  opacityPress = 0.15
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const size = useMotionValue(0);
  const opacity = useMotionValue(0);

  useEffect(() => {
    if (isPressed) {
      size.set(200);
      opacity.set(opacityPress);
    } else if (isHovered) {
      size.set(150);
      opacity.set(opacityHover);
    } else {
      size.set(0);
      opacity.set(0);
    }
  }, [isHovered, isPressed, opacityHover, opacityPress, size, opacity]);

  const handlePointerMove = (e: React.PointerEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    }
  };

  const styles = {
    container: {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      overflow: 'hidden',
      pointerEvents: 'none' as const,
      borderRadius: 'inherit'
    },
    layer: {
      position: 'absolute' as const,
      backgroundColor: color,
      borderRadius: '50%',
      pointerEvents: 'none' as const,
      transform: 'translate(-50%, -50%)'
    }
  };

  return (
    <div 
      ref={containerRef}
      style={styles.container}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onPointerDown={() => setIsPressed(true)}
      onPointerUp={() => setIsPressed(false)}
      onPointerMove={handlePointerMove}
    >
      <motion.div
        style={{
          ...styles.layer,
          left: mouseX,
          top: mouseY,
          width: size,
          height: size,
          opacity: opacity
        }}
        transition={{ duration: Theme.Motion.Standard / 1000, ease: 'easeOut' }}
      />
    </div>
  );
};
