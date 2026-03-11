import React, { useState } from 'react';
import { Card } from '../Package/Card';
import { ControlPanel } from '../Section/ControlPanel';
import { Theme } from '../../styles/theme';

export const VariantA: React.FC = () => {
  const [config, setConfig] = useState({
    sizingMode: 'COVER' as 'CLAMP' | 'CONTAIN' | 'COVER',
    hoverEffect: 'lift' as 'lift' | 'glow' | 'scale',
    overline: 'NEW RELEASE',
    title: 'The Minimalist Edge',
    subtitle: 'Designing for clarity',
    paragraph: 'Discover how reducing cognitive load and focusing on essential elements creates a premium user experience.',
    isDark: false,
    mediaSrc: 'https://picsum.photos/seed/minimal/800/600'
  });

  const handleChange = (key: string, value: any) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'row' as const,
      gap: Theme.Space.XXL,
      padding: Theme.Space.XXL,
      minHeight: '100vh',
      backgroundColor: config.isDark ? '#ffffff' : '#0a0a0a',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background-color 0.3s ease',
      flexWrap: 'wrap' as const
    },
    preview: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      minWidth: '300px'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.preview}>
        <Card {...config} />
      </div>
      <ControlPanel config={config} onChange={handleChange} />
    </div>
  );
};
