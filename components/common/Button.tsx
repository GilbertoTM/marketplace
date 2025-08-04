import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  useColorScheme,
} from 'react-native';
import { getColors } from '@/constants/Colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  style,
  textStyle,
}: ButtonProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = getColors(isDark);
  const styles = createStyles(isDark, colors);

  const buttonStyles = [
    styles.button,
    styles[`button${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof styles],
    styles[`button${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles],
    disabled && styles.buttonDisabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`text${variant.charAt(0).toUpperCase() + variant.slice(1)}` as keyof typeof styles],
    styles[`text${size.charAt(0).toUpperCase() + size.slice(1)}` as keyof typeof styles],
    disabled && styles.textDisabled,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={textStyles}>{title}</Text>
    </TouchableOpacity>
  );
}

const createStyles = (isDark: boolean, colors: any) =>
  StyleSheet.create({
    button: {
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    
    // Variants
    buttonPrimary: {
      backgroundColor: colors.primary,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    buttonSecondary: {
      backgroundColor: colors.backgroundTertiary,
    },
    buttonOutline: {
      backgroundColor: colors.transparent,
      borderWidth: 2,
      borderColor: colors.primary,
    },
    
    // Sizes
    buttonSmall: {
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    buttonMedium: {
      paddingHorizontal: 20,
      paddingVertical: 12,
    },
    buttonLarge: {
      paddingHorizontal: 24,
      paddingVertical: 16,
    },
    
    // Disabled
    buttonDisabled: {
      backgroundColor: colors.textTertiary,
      shadowOpacity: 0,
      elevation: 0,
    },
    
    // Text Styles
    text: {
      fontWeight: '600',
    },
    
    // Text Variants
    textPrimary: {
      color: isDark ? '#0F172A' : '#FFFFFF',
    },
    textSecondary: {
      color: colors.text,
    },
    textOutline: {
      color: colors.primary,
    },
    
    // Text Sizes
    textSmall: {
      fontSize: 14,
    },
    textMedium: {
      fontSize: 16,
    },
    textLarge: {
      fontSize: 18,
    },
    
    // Text Disabled
    textDisabled: {
      color: colors.textTertiary,
    },
  });