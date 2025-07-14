import React from 'react';
import { SvgProps } from 'react-native-svg';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { ThemeSVG, ThemeSVGProps } from './ThemeSVG';
import { IconName, getIconComponent } from '../utils/iconUtils';

export interface IconProps extends Omit<ThemeSVGProps, 'SvgComponent'> {
  name: IconName;
  size?: number; // Convenience prop for setting both width and height
  containerStyle?: ViewStyle;
  badge?: boolean;
  badgeColor?: string;
  badgeSize?: number;
  badgePosition?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

export const Icon: React.FC<IconProps> = ({
  name,
  size,
  width,
  height,
  containerStyle,
  badge = false,
  badgeColor = '#ff4444',
  badgeSize = 8,
  badgePosition = 'top-right',
  ...props
}) => {
  const SvgComponent = getIconComponent(name);
  const iconWidth = width || size || 24;
  const iconHeight = height || size || 24;

  const getBadgeStyle = () => {
    const baseStyle = {
      position: 'absolute' as const,
      width: badgeSize,
      height: badgeSize,
      backgroundColor: badgeColor,
      borderRadius: badgeSize / 2,
    };

    switch (badgePosition) {
      case 'top-right':
        return { ...baseStyle, top: 0, right: 0 };
      case 'top-left':
        return { ...baseStyle, top: 0, left: 0 };
      case 'bottom-right':
        return { ...baseStyle, bottom: 0, right: 0 };
      case 'bottom-left':
        return { ...baseStyle, bottom: 0, left: 0 };
      default:
        return { ...baseStyle, top: 0, right: 0 };
    }
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <ThemeSVG
        SvgComponent={SvgComponent}
        width={iconWidth}
        height={iconHeight}
        {...props}
      />
      {badge && <View style={getBadgeStyle()} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
});

export default Icon;
