import React from 'react';
import { Theme } from '../../styles/theme';
import { Text } from '../Core/Text';

interface ControlPanelProps {
  config: any;
  onChange: (key: string, value: any) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ config, onChange }) => {
  const styles = {
    panel: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: Theme.Space.M,
      padding: Theme.Space.L,
      backgroundColor: Theme.Color.Base.Surface[1],
      borderRadius: Theme.Radius.M,
      boxShadow: Theme.Effect.Shadow.Drop[1],
      width: '300px',
      border: `1px solid ${Theme.Color.Base.Surface[3]}`
    },
    field: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: Theme.Space.Base
    },
    input: {
      padding: `${Theme.Space.S}px ${Theme.Space.M}px`,
      borderRadius: Theme.Radius.Base,
      border: `1px solid ${Theme.Color.Base.Surface[3]}`,
      backgroundColor: Theme.Color.Base.Surface[2],
      color: Theme.Color.Base.Content[1],
      fontFamily: Theme.Type.Readable.Body.M.fontFamily,
      fontSize: '14px',
      outline: 'none'
    },
    select: {
      padding: `${Theme.Space.S}px ${Theme.Space.M}px`,
      borderRadius: Theme.Radius.Base,
      border: `1px solid ${Theme.Color.Base.Surface[3]}`,
      backgroundColor: Theme.Color.Base.Surface[2],
      color: Theme.Color.Base.Content[1],
      fontFamily: Theme.Type.Readable.Body.M.fontFamily,
      fontSize: '14px',
      outline: 'none',
      cursor: 'pointer'
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: Theme.Space.S,
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.panel}>
      <Text type="Title" size="M">Properties</Text>
      
      <div style={styles.field}>
        <Text type="Label" size="S">Sizing Mode</Text>
        <select 
          style={styles.select} 
          value={config.sizingMode} 
          onChange={(e) => onChange('sizingMode', e.target.value)}
        >
          <option value="CLAMP">CLAMP (Fit Content)</option>
          <option value="CONTAIN">CONTAIN (Letterbox)</option>
          <option value="COVER">COVER (Fill)</option>
        </select>
      </div>

      <div style={styles.field}>
        <Text type="Label" size="S">Hover Effect</Text>
        <select 
          style={styles.select} 
          value={config.hoverEffect} 
          onChange={(e) => onChange('hoverEffect', e.target.value)}
        >
          <option value="lift">Lift</option>
          <option value="glow">Glow</option>
          <option value="scale">Scale</option>
        </select>
      </div>

      <div style={styles.field}>
        <Text type="Label" size="S">Overline</Text>
        <input 
          style={styles.input} 
          value={config.overline} 
          onChange={(e) => onChange('overline', e.target.value)} 
        />
      </div>

      <div style={styles.field}>
        <Text type="Label" size="S">Title</Text>
        <input 
          style={styles.input} 
          value={config.title} 
          onChange={(e) => onChange('title', e.target.value)} 
        />
      </div>

      <div style={styles.field}>
        <Text type="Label" size="S">Subtitle</Text>
        <input 
          style={styles.input} 
          value={config.subtitle} 
          onChange={(e) => onChange('subtitle', e.target.value)} 
        />
      </div>

      <div style={styles.field}>
        <Text type="Label" size="S">Paragraph</Text>
        <textarea 
          style={{ ...styles.input, minHeight: '80px', resize: 'vertical' }} 
          value={config.paragraph} 
          onChange={(e) => onChange('paragraph', e.target.value)} 
        />
      </div>

      <label style={styles.checkbox}>
        <input 
          type="checkbox" 
          checked={config.isDark} 
          onChange={(e) => onChange('isDark', e.target.checked)} 
        />
        <Text type="Body" size="M">Dark Mode</Text>
      </label>
    </div>
  );
};
