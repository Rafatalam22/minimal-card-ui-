# Project Documentation

## Overview
This project implements a modular, reactive, and persuasion-driven design system following a Bold, Minimalist, and Premium experience.

## Directory Tree
```
/
├── Asset/
│   ├── 3DModel/
│   ├── Icon/
│   ├── Illustration/
│   ├── Image/
│   ├── Typeface/
│   └── Video/
├── src/
│   ├── components/
│   │   ├── App/
│   │   │   └── VariantA.tsx      # Main application variant showcasing the Card
│   │   ├── Core/
│   │   │   ├── Icon.tsx          # Reusable icon component
│   │   │   ├── StateLayer.tsx    # Interactive hover/press state layer
│   │   │   └── Text.tsx          # Typography component
│   │   ├── Package/
│   │   │   └── Card.tsx          # The main Card component
│   │   └── Section/
│   │       └── ControlPanel.tsx  # Property controls for the Card
│   ├── styles/
│   │   └── theme.ts              # Design tokens and JS object styles
│   ├── App.tsx
│   └── main.tsx
├── importmap.js                  # External import map for dependencies
└── index.html
```

## ELI10 TLDR
We built a super clean, premium Card component. It doesn't use standard CSS classes (like Tailwind) but instead uses smart JavaScript objects for styling. It has a cool hover effect that follows your mouse, and a control panel so you can tweak its look in real-time!
