// ملف الألوان والثوابت للتطبيق
export const COLORS = {
  // الألوان الأساسية
  primary: '#2563EB',
  primaryDark: '#1E40AF',
  secondary: '#10B981',
  secondaryDark: '#059669',
  accent: '#F59E0B',
  accentDark: '#D97706',

  // الألوان المحايدة
  white: '#FFFFFF',
  black: '#111827',
  background: '#F9FAFB',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  gray: '#9CA3AF',

  // ألوان الحالات
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // تدرجات
  gradientPrimary: ['#2563EB', '#1E40AF'],
  gradientSecondary: ['#10B981', '#059669'],
  gradientAccent: ['#F59E0B', '#D97706'],
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
};

export const FONT_WEIGHTS = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
};

export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 10},
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 8,
  },
};
