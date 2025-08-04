export const Colors = {
  light: {
    // Primary Colors
    primary: '#22C55E',
    primaryLight: '#4ADE80',
    primaryDark: '#16A34A',
    
    // Background Colors
    background: '#FFFFFF',
    backgroundSecondary: '#F8FAFC',
    backgroundTertiary: '#F1F5F9',
    
    // Text Colors
    text: '#1E293B',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    
    // Border Colors
    border: '#E2E8F0',
    borderSecondary: '#CBD5E1',
    
    // Status Colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    // Special Colors
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
  dark: {
    // Primary Colors
    primary: '#4ADE80',
    primaryLight: '#6EE7B7',
    primaryDark: '#22C55E',
    
    // Background Colors
    background: '#0F172A',
    backgroundSecondary: '#1E293B',
    backgroundTertiary: '#334155',
    
    // Text Colors
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    textTertiary: '#64748B',
    
    // Border Colors
    border: '#1E293B',
    borderSecondary: '#334155',
    
    // Status Colors
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#3B82F6',
    
    // Special Colors
    white: '#FFFFFF',
    black: '#000000',
    transparent: 'transparent',
  },
};

export const getColors = (isDark: boolean) => {
  return isDark ? Colors.dark : Colors.light;
};