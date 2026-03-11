import React from 'react';
import { Theme } from '../../styles/theme';

interface TextProps {
  children: React.ReactNode;
  type?: 'Display' | 'Quote' | 'Data' | 'Headline' | 'Title' | 'Body' | 'Label';
  size?: 'L' | 'M' | 'S';
  color?: string;
  style?: React.CSSProperties;
}

export const Text: React.FC<TextProps> = ({
  children,
  type = 'Body',
  size = 'M',
  color = Theme.Color.Base.Content[1],
  style = {}
}) => {
  let typographyStyle = {};
  
  if (type === 'Display' || type === 'Quote' || type === 'Data') {
    typographyStyle = (Theme.Type.Expressive as any)[type]?.[size] || Theme.Type.Readable.Body.M;
  } else {
    typographyStyle = (Theme.Type.Readable as any)[type]?.[size] || Theme.Type.Readable.Body.M;
  }

  const mergedStyle = {
    ...typographyStyle,
    color,
    margin: 0,
    ...style
  };

  const Tag = type === 'Display' ? 'h1' : type === 'Headline' ? 'h2' : type === 'Title' ? 'h3' : type === 'Label' ? 'span' : 'p';

  return <Tag style={mergedStyle}>{children}</Tag>;
};
