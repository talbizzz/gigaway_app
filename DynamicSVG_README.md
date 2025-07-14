# Dynamic SVG Color Replacement in Expo React Native

This guide shows you how to set up dynamic SVG color replacement in an Expo React Native project, allowing you to change SVG colors dynamically through props.

## Prerequisites

- Node.js and npm installed
- Expo CLI installed (`npm install -g @expo/cli`)
- Basic knowledge of React Native and Expo

## Step 1: Create a New Expo Project

```bash
npx create-expo-app MyApp
cd MyApp
```

## Step 2: Install Required Dependencies

```bash
npm install react-native-svg
npm install --save-dev react-native-svg-transformer @svgr/core
```

## Step 3: Configure Metro for SVG Support

Create or update `metro.config.js`:

```javascript
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.transformer = {
  ...config.transformer,
  babelTransformerPath: require.resolve("react-native-svg-transformer"),
};

config.resolver = {
  ...config.resolver,
  assetExts: config.resolver.assetExts.filter((ext) => ext !== "svg"),
  sourceExts: [...config.resolver.sourceExts, "svg"],
};

module.exports = config;
```

## Step 4: Create TypeScript Declaration for SVG

Create `declaration.d.ts` in your project root:

```typescript
declare module "*.svg" {
  import React from "react";
  import { SvgProps } from "react-native-svg";
  const content: React.FC<
    SvgProps & {
      primary?: string;
      secondary?: string;
    }
  >;
  export default content;
}
```

## Step 5: Configure SVGR for Dynamic Color Replacement

Create `.svgrrc.js` in your project root:

```javascript
module.exports = {
  native: true,
  replaceAttrValues: {
    white: "#fff",
    "#fff": "{props.primary}",
    "#f00": "{props.secondary}",
  },
  svgProps: {
    width: "{props.width}",
    height: "{props.height}",
  },
};
```

### Color Replacement Rules:

- `#fff` (white) → `{props.primary}`
- `#f00` (red) → `{props.secondary}`
- You can add more color mappings as needed

## Step 6: Create SVG Assets

Create the directory structure:

```
assets/
  svgs/
    ArrowRight.svg
```

Create `assets/svgs/ArrowRight.svg`:

```xml
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5L15 12L8 19" stroke="#fff" stroke-width="2" stroke-linecap="round"
        stroke-linejoin="round" />
</svg>
```

**Important**: Use `#fff` for colors you want to replace with `primary` and `#f00` for colors you want to replace with `secondary`.

## Step 7: Create a Theme System

Create `styles/theme.ts`:

```typescript
export const useStyles = () => {
  return {
    colors: {
      primary: "#007AFF",
      secondary: "#5856D6",
      medium: "#8E8E93",
      white: "#FFFFFF",
      dark: "#000000",
    },
  };
};
```

## Step 8: Create the ThemeSVG Component

Create `components/ThemeSVG.tsx`:

```tsx
import React from "react";
import { SvgProps } from "react-native-svg";
import { useStyles } from "../styles/theme";

// Import your SVG files
import ArrowRight from "../assets/svgs/ArrowRight.svg";

export type SVGName = "ArrowRight";

const svgs: {
  [name: string]: React.FC<SvgProps & { primary?: string; secondary?: string }>;
} = {
  ArrowRight: ArrowRight,
};

type Props = {
  name: SVGName;
  primaryColor?: string;
  secondaryColor?: string;
} & SvgProps;

export const ThemeSVG = (props: Props) => {
  const { name, primaryColor, secondaryColor, ...svgProps } = props;
  const theme = useStyles();
  const Icon = svgs[name];

  return (
    <Icon
      {...svgProps}
      primary={primaryColor ?? theme.colors.primary}
      secondary={secondaryColor ?? theme.colors.secondary}
    />
  );
};
```

## Step 9: Use the ThemeSVG Component

Update your `App.tsx`:

```tsx
import { View } from "react-native";
import { ThemeSVG } from "./components/ThemeSVG";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
      }}
    >
      {/* Uses theme primary color (blue) */}
      <ThemeSVG name="ArrowRight" width={100} height={100} />

      {/* Uses custom primary color (red) */}
      <ThemeSVG name="ArrowRight" width={100} height={100} primaryColor="red" />

      {/* Uses custom primary and secondary colors */}
      <ThemeSVG
        name="ArrowRight"
        width={100}
        height={100}
        primaryColor="green"
        secondaryColor="purple"
      />
    </View>
  );
}
```

## Step 10: Clear Metro Cache and Start

```bash
npx expo start --clear
```

## How It Works

1. **SVG Transformation**: The `react-native-svg-transformer` uses `@svgr/core` to transform SVG files into React components
2. **Color Replacement**: The `.svgrrc.js` configuration tells SVGR to replace specific color values with prop references
3. **Dynamic Props**: The transformed SVG components accept `primary` and `secondary` props
4. **Theme Integration**: The `ThemeSVG` component wraps the SVG components and provides theme-based defaults

## Adding More SVGs

To add more SVGs:

1. Add the SVG file to `assets/svgs/`
2. Make sure it uses `#fff` for primary colors and `#f00` for secondary colors
3. Import it in `ThemeSVG.tsx`
4. Add it to the `SVGName` type and `svgs` object

## Troubleshooting

### SVG Colors Not Changing

- Ensure your SVG uses `#fff` or `#f00` for the colors you want to replace
- Clear Metro cache: `npx expo start --clear`
- Check that `.svgrrc.js` is in your project root

### TypeScript Errors

- Make sure `declaration.d.ts` is in your project root
- Ensure `react-native-svg` is installed

### Metro Build Errors

- Restart Metro with `npx expo start --clear`
- Ensure `metro.config.js` is configured correctly

## Testing the Configuration

You can test if the SVGR configuration is working by running this command in your project root:

```bash
node -e "
const { resolveConfig, transform } = require('@svgr/core');
const fs = require('fs');
const path = require('path');

const svgPath = './assets/svgs/ArrowRight.svg';
const svgContent = fs.readFileSync(svgPath, 'utf8');

resolveConfig(path.dirname(svgPath)).then(config => {
  const defaultConfig = {
    native: true,
    plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx']
  };

  const finalConfig = { ...defaultConfig, ...config };
  return transform(svgContent, finalConfig);
}).then(result => {
  console.log('Transformed SVG component:');
  console.log(result);
});
"
```

This should show you the transformed React component with `{props.primary}` instead of `#fff`.

## Example Output

When working correctly, your SVG transformation should convert:

```xml
<path stroke="#fff" ... />
```

Into:

```jsx
<Path stroke={props.primary} ... />
```

This allows you to dynamically change SVG colors through props in your React Native app!
