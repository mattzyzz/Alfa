import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  margin?: number;
  borderRadius?: number;
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  shadow?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 16,
  margin = 0,
  borderRadius = 12,
  backgroundColor = Colors.COMMON.white,
  borderColor = Colors.COMMON.lightGray,
  borderWidth = 1,
  shadow = false,
}) => {
  const cardStyle: ViewStyle = {
    backgroundColor,
    borderRadius,
    padding,
    margin,
    borderWidth,
    borderColor,
  };

  if (shadow) {
    cardStyle.shadowColor = Colors.COMMON.black;
    cardStyle.shadowOffset = {
      width: 0,
      height: 2,
    };
    cardStyle.shadowOpacity = 0.1;
    cardStyle.shadowRadius = 4;
    cardStyle.elevation = 3; // Android shadow
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

export default Card;