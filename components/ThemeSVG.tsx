import React, { cloneElement } from 'react';
import { SvgProps } from 'react-native-svg';
import { View, StyleSheet } from 'react-native';

export interface ThemeSVGProps {
  SvgComponent: React.FC<SvgProps>;
  primaryColor?: string;
  secondaryColor?: string;
  width?: number;
  height?: number;
  style?: any;
  testID?: string;
}

export const ThemeSVG: React.FC<ThemeSVGProps> = ({
  SvgComponent,
  primaryColor = '#000000',
  secondaryColor = '#666666',
  width = 24,
  height,
  style,
  testID,
  ...props
}) => {
  const svgHeight = height || width;

  // Create a wrapper that passes color props to the SVG
  const enhancedProps: SvgProps = {
    width,
    height: svgHeight,
    fill: primaryColor,
    color: primaryColor,
    style: [
      {
        // CSS custom properties for advanced SVG color theming
        '--primary-color': primaryColor,
        '--secondary-color': secondaryColor,
      } as any,
      style,
    ],
    testID,
    ...props,
  };

  return (
    <View style={[styles.container, { width, height: svgHeight }]}>
      <SvgComponent {...enhancedProps} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ThemeSVG;
