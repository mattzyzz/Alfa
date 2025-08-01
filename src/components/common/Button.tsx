import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { Colors } from '@/constants/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  colorScheme?: 'AI' | 'GRID' | 'YOUTH_PASS' | 'COIN';
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
  colorScheme = 'AI',
}) => {
  const getColorScheme = () => {
    switch (colorScheme) {
      case 'AI':
        return Colors.AI;
      case 'GRID':
        return Colors.GRID;
      case 'YOUTH_PASS':
        return Colors.YOUTH_PASS;
      case 'COIN':
        return Colors.COIN;
      default:
        return Colors.AI;
    }
  };

  const colors = getColorScheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    };

    // Size
    switch (size) {
      case 'small':
        baseStyle.paddingVertical = 8;
        baseStyle.paddingHorizontal = 16;
        break;
      case 'medium':
        baseStyle.paddingVertical = 12;
        baseStyle.paddingHorizontal = 20;
        break;
      case 'large':
        baseStyle.paddingVertical = 16;
        baseStyle.paddingHorizontal = 24;
        break;
    }

    // Variant
    switch (variant) {
      case 'primary':
        baseStyle.backgroundColor = disabled ? Colors.COMMON.gray : colors.primary;
        break;
      case 'secondary':
        baseStyle.backgroundColor = disabled ? Colors.COMMON.lightGray : colors.background;
        baseStyle.borderWidth = 1;
        baseStyle.borderColor = disabled ? Colors.COMMON.gray : colors.border;
        break;
      case 'outline':
        baseStyle.backgroundColor = 'transparent';
        baseStyle.borderWidth = 1;
        baseStyle.borderColor = disabled ? Colors.COMMON.gray : colors.primary;
        break;
    }

    return baseStyle;
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontWeight: '600',
    };

    // Size
    switch (size) {
      case 'small':
        baseStyle.fontSize = 14;
        break;
      case 'medium':
        baseStyle.fontSize = 16;
        break;
      case 'large':
        baseStyle.fontSize = 18;
        break;
    }

    // Variant
    switch (variant) {
      case 'primary':
        baseStyle.color = disabled ? Colors.COMMON.white : colors.secondary;
        break;
      case 'secondary':
        baseStyle.color = disabled ? Colors.COMMON.gray : colors.text;
        break;
      case 'outline':
        baseStyle.color = disabled ? Colors.COMMON.gray : colors.primary;
        break;
    }

    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[getTextStyle(), textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default Button;