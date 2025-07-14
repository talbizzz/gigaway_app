# SVG Icon System

This project includes a flexible SVG icon system that allows you to easily use SVG icons with customizable colors and sizes.

## Features

- 🎨 **Customizable Colors**: Define primary and secondary colors for your SVG icons
- 📏 **Flexible Sizing**: Set width and height independently or use square dimensions
- 🎯 **TypeScript Support**: Full TypeScript support with proper type definitions
- 🔧 **Easy Import**: Simple import system for all your SVG icons
- 🎨 **Theme Support**: Built-in theme system with light/dark mode support

## Setup

The system is already configured with:
- `react-native-svg` for SVG rendering
- `react-native-svg-transformer` for importing SVG files as components
- Metro config for SVG transformation
- TypeScript declarations for SVG imports

## Usage

### Basic Usage

```tsx
import { ThemeSVG } from './components/ThemeSVG';
import { StarIcon } from './assets/svgs';

// Simple usage with default colors
<ThemeSVG SvgComponent={StarIcon} width={24} />

// With custom colors
<ThemeSVG 
  SvgComponent={StarIcon} 
  primaryColor="#ff4444" 
  secondaryColor="#ffaaaa"
  width={32} 
/>
```

### Available Props

- `SvgComponent`: The imported SVG component
- `primaryColor`: Main color for the icon (default: #000000)
- `secondaryColor`: Secondary color for accent elements (default: #666666)
- `width`: Icon width in pixels (default: 24)
- `height`: Icon height in pixels (defaults to width if not specified)
- `style`: Additional styling
- `testID`: For testing purposes

### Adding New Icons

1. Place your SVG file in `assets/svgs/`
2. Export it in `assets/svgs/index.ts`
3. Use `currentColor` for primary color and `var(--secondary-color, #666666)` for secondary color in your SVG

Example SVG structure:
```svg
<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="..." fill="currentColor"/>
  <circle cx="12" cy="8.5" r="2" fill="var(--secondary-color, #666666)"/>
</svg>
```

### Theme System

Use the built-in theme system for consistent colors:

```tsx
import { useTheme, useThemedSVGProps } from './hooks/useTheme';

const theme = useTheme(false); // false for light mode, true for dark mode
const svgProps = useThemedSVGProps(theme, 'primary');

<ThemeSVG SvgComponent={StarIcon} {...svgProps} width={32} />
```

## File Structure

```
assets/svgs/
├── index.ts          # Export all icons
├── star-icon.svg
├── heart-icon.svg
└── menu-icon.svg

components/
└── ThemeSVG.tsx      # Main component

hooks/
└── useTheme.ts       # Theme system
```
