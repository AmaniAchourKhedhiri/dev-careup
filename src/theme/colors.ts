export const C = {
  primary:      '#05C4DC',
  primaryDark:  '#0497a8',
  secondary:    '#001551',
  secondaryMid: '#002177',
  bg:           '#f8fbff',
  bgMuted:      '#eef6f8',
  border:       '#dde8f0',
  text:         '#333333',
  textMed:      '#4a5568',
  muted:        '#6c757d',
  error:        '#dc3545',
  errorBg:      '#fff0f1',
  success:      '#28a745',
  successBg:    '#f0fff4',
  warning:      '#f59e0b',
  white:        '#ffffff',
 
  // ... tes propriétés existantes ...
  navy:      '#001551',   // alias de secondary
  textMuted: '#6c757d',  // alias de muted

  gradPrimary: ['#05C4DC', '#0497a8'] as string[],
  gradNavy:    ['#001551', '#002177', '#0a3199'] as string[],

  shadowSm: { shadowColor: '#05C4DC', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 3 },
  shadowMd: { shadowColor: '#05C4DC', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 16, elevation: 8 },
  shadowNavy: { shadowColor: '#001551', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.18, shadowRadius: 16, elevation: 8 },
  shadowCard: { shadowColor: '#001551', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 7, elevation: 2 },
};

export const FONT = {
  regular:   'Nunito-Regular',
  semiBold:  'Nunito-SemiBold',
  bold:      'Nunito-Bold',
  extraBold: 'Nunito-ExtraBold',
  black:     'Nunito-Black',
};

// Alias used by several screens (CguScreen, LegalScreen, ErrorState, Loader)
export const colors = {
  primary:   C.primary,
  cyan:      C.primary,
  secondary: C.secondary,
  bg:        C.bg,
  bgMuted:   C.bgMuted,
  border:    C.border,
  text:      C.text,
  textMed:   C.textMed,
  textMuted: C.muted,
  muted:     C.muted,
  error:     C.error,
  errorBg:   C.errorBg,
  success:   C.success,
  successBg: C.successBg,
  warning:   C.warning,
  white:     C.white,
  navy:      C.secondary,
};
