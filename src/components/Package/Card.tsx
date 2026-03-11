import React from 'react';
import { Theme, DarkTheme } from '../../styles/theme';
import { StateLayer } from '../Core/StateLayer';
import { Text } from '../Core/Text';
import { motion } from 'framer-motion';
import { ArrowRight } from '@phosphor-icons/react';

interface CardProps {
  mediaSrc?: string;
  mediaType?: 'image' | 'video';
  overline?: string;
  title?: string;
  subtitle?: string;
  paragraph?: string;
  icon?: React.ReactNode;
  isDark?: boolean;
  sizingMode?: 'CLAMP' | 'CONTAIN' | 'COVER';
  hoverEffect?: 'lift' | 'glow' | 'scale';
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  mediaSrc = 'https://picsum.photos/seed/card/400/300',
  mediaType = 'image',
  overline = 'OVERLINE LABEL',
  title = 'Card Title',
  subtitle = 'Sub Title',
  paragraph = 'This is a brief paragraph describing the content of the card. It should be concise and engaging.',
  icon = <ArrowRight size={20} weight="bold" />,
  isDark = false,
  sizingMode = 'COVER',
  hoverEffect = 'lift',
  onClick
}) => {
  const currentTheme = isDark ? DarkTheme : Theme;

  const styles = {
    base: {
      position: 'relative' as const,
      display: 'flex',
      flexDirection: 'column' as const,
      backgroundColor: currentTheme.Color.Base.Surface[1],
      borderRadius: currentTheme.Radius.M,
      overflow: 'hidden',
      boxShadow: currentTheme.Effect.Shadow.Drop[1],
      cursor: onClick ? 'pointer' : 'default',
      width: '100%',
      maxWidth: '400px',
      border: `1px solid ${currentTheme.Color.Base.Surface[3]}`
    },
    mediaContainer: {
      width: '100%',
      height: '200px',
      position: 'relative' as const,
      overflow: 'hidden',
      backgroundColor: currentTheme.Color.Base.Surface[2]
    },
    media: {
      width: '100%',
      height: '100%',
      objectFit: sizingMode === 'CLAMP' ? 'none' : sizingMode === 'CONTAIN' ? 'contain' : 'cover' as any,
    },
    content: {
      padding: currentTheme.Space.L,
      display: 'flex',
      flexDirection: 'column' as const,
      gap: currentTheme.Space.S,
      flex: 1
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    },
    iconContainer: {
      color: currentTheme.Color.Base.Content[2],
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '32px',
      height: '32px',
      borderRadius: currentTheme.Radius.Full,
      backgroundColor: currentTheme.Color.Base.Surface[2]
    }
  };

  const hoverVariants = {
    lift: { y: -8, boxShadow: currentTheme.Effect.Shadow.Drop[2] },
    glow: { boxShadow: `0 0 20px ${currentTheme.Color.Feedback.Focus.Surface[1]}` },
    scale: { scale: 1.02, boxShadow: currentTheme.Effect.Shadow.Drop[2] }
  };

  return (
    <motion.div
      style={styles.base}
      whileHover={hoverEffect ? hoverVariants[hoverEffect] : undefined}
      transition={{ duration: currentTheme.Motion.Standard / 1000, ease: 'easeOut' }}
      onClick={onClick}
    >
      <StateLayer color={currentTheme.Color.Base.Content[1]} />
      
      {mediaSrc && (
        <div style={styles.mediaContainer}>
          {mediaType === 'image' ? (
            <img src={mediaSrc} alt={title} style={styles.media} referrerPolicy="no-referrer" />
          ) : (
            <video src={mediaSrc} style={styles.media} autoPlay muted loop playsInline />
          )}
        </div>
      )}

      <div style={styles.content}>
        <div style={styles.header}>
          <div>
            {overline && (
              <Text type="Label" size="S" color={currentTheme.Color.Base.Content[3]} style={{ marginBottom: currentTheme.Space.Base }}>
                {overline}
              </Text>
            )}
            {title && (
              <Text type="Title" size="M" color={currentTheme.Color.Base.Content[1]}>
                {title}
              </Text>
            )}
          </div>
          {icon && (
            <div style={styles.iconContainer}>
              {icon}
            </div>
          )}
        </div>
        
        {subtitle && (
          <Text type="Body" size="M" color={currentTheme.Color.Base.Content[2]} style={{ fontWeight: 500 }}>
            {subtitle}
          </Text>
        )}
        
        {paragraph && (
          <Text type="Body" size="M" color={currentTheme.Color.Base.Content[3]} style={{ marginTop: currentTheme.Space.S }}>
            {paragraph}
          </Text>
        )}
      </div>
    </motion.div>
  );
};
