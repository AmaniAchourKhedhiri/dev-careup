export const C = {
  // ── Couleurs principales (logo) ──────────────────────
  primary:      '#05C4DC',   // cyan logo
  primaryDark:  '#0497a8',   // teal logo

  // ── Secondary → teal profond (au lieu de navy quasi-noir) ──
  secondary:    '#075e73',   // teal foncé lisible
  secondaryMid: '#0891b2',   // teal moyen

  // ── Backgrounds ─────────────────────────────────────
  bg:           '#f0fbfd',   // blanc très légèrement cyan
  bgMuted:      '#e0f5f8',
  border:       '#b8e8f0',
  text:         '#0e3a47',   // bleu-encre teal sombre
  textMed:      '#2d6e80',
  muted:        '#6aabba',
  error:        '#dc3545',
  errorBg:      '#fff0f1',
  success:      '#17a85a',
  successBg:    '#edfbf3',
  warning:      '#f59e0b',
  warningBg:    '#fffbeb',
  white:        '#ffffff',

  // ── Gradients ────────────────────────────────────────
  gradPrimary: ['#05C4DC', '#0497a8'] as [string, string],

  //  Avant  : ['#001551','#002177','#0a3199']  — bleu nuit très sombre
  //  Après  : teal moyen → cyan logo  (reste dans la palette du logo)
  gradNavy: ['#075e73', '#0891b2', '#05C4DC'] as [string, string, string],

  // ── Shadows ──────────────────────────────────────────
  shadowSm: {
    shadowColor: '#05C4DC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  shadowMd: {
    shadowColor: '#05C4DC',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 8,
  },
  shadowNavy: {
    shadowColor: '#075e73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  shadowCard: {
    shadowColor: '#075e73',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 7,
    elevation: 2,
  },
};

export const FONT = {
  regular:    'Nunito-Regular',
  semiBold:   'Nunito-SemiBold',
  bold:       'Nunito-Bold',
  extraBold:  'Nunito-ExtraBold',
  black:      'Nunito-Black',
};

// Alias rétrocompatibilité
export const colors = C;