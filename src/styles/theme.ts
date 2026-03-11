export const Theme = {
  Color: {
    Base: {
      Surface: { 1: '#ffffff', 2: '#f5f5f5', 3: '#e0e0e0' },
      Content: { 1: '#000000', 2: '#333333', 3: '#666666' }
    },
    Accent: {
      Surface: { 1: '#000000' },
      Content: { 1: '#ffffff' }
    },
    Feedback: {
      Success: { Surface: { 1: '#e6f4ea' }, Content: { 1: '#1e8e3e' } },
      Warning: { Surface: { 1: '#fef7e0' }, Content: { 1: '#f29900' } },
      Error: { Surface: { 1: '#fce8e6' }, Content: { 1: '#d93025' } },
      Focus: { Surface: { 1: '#e8f0fe' }, Content: { 1: '#1a73e8' } },
      Signal: { Surface: { 1: '#f3e8fd' }, Content: { 1: '#9334e6' } }
    }
  },
  Type: {
    Expressive: {
      Display: { L: { fontFamily: 'Bebas Neue', fontSize: '48px', lineHeight: '1.1', fontWeight: 400 } },
      Quote: { M: { fontFamily: 'Comic Neue', fontSize: '24px', lineHeight: '1.4', fontWeight: 400, fontStyle: 'italic' } },
      Data: { S: { fontFamily: 'Victor Mono', fontSize: '12px', lineHeight: '1.5', fontWeight: 500 } }
    },
    Readable: {
      Headline: { L: { fontFamily: 'Inter', fontSize: '32px', lineHeight: '1.2', fontWeight: 600 } },
      Title: { M: { fontFamily: 'Inter', fontSize: '20px', lineHeight: '1.3', fontWeight: 500 } },
      Body: { M: { fontFamily: 'Inter', fontSize: '16px', lineHeight: '1.5', fontWeight: 400 } },
      Label: { S: { fontFamily: 'Inter', fontSize: '12px', lineHeight: '1.4', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' } }
    }
  },
  Space: {
    Base: 4,
    S: 8,
    M: 16,
    L: 24,
    XL: 32,
    XXL: 48
  },
  Radius: {
    Base: 4,
    S: 8,
    M: 16,
    L: 24,
    Full: 9999
  },
  Effect: {
    Shadow: {
      Drop: { 1: '0 4px 12px rgba(0,0,0,0.05)', 2: '0 8px 24px rgba(0,0,0,0.1)' },
      Inset: { 1: 'inset 0 2px 4px rgba(0,0,0,0.05)' }
    },
    Light: {
      Spot: { 1: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.8), transparent)' }
    }
  },
  Motion: {
    Base: 100,
    Standard: 300
  }
};

export const DarkTheme = {
  ...Theme,
  Color: {
    ...Theme.Color,
    Base: {
      Surface: { 1: '#0a0a0a', 2: '#141414', 3: '#1f1f1f' },
      Content: { 1: '#ffffff', 2: '#cccccc', 3: '#999999' }
    },
    Accent: {
      Surface: { 1: '#ffffff' },
      Content: { 1: '#000000' }
    }
  }
};
