import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, Image, Modal, Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import i18n from '../../../i18n/i18n';
import Btn from '../../../ui/components/Btn';
import { C, FONT } from '../../../theme/colors';

// ─── Types ───────────────────────────────────────────────────────────────────

type Props = { navigation: { navigate: (screen: string) => void } };

// ─── Langues disponibles ──────────────────────────────────────────────────────

const LANGS = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'ar', label: 'العربية',  flag: '🇹🇳' },
  { code: 'en', label: 'English',  flag: '🇬🇧' },
];

// ─── Composant ────────────────────────────────────────────────────────────────

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const [slide, setSlide]       = useState(0);
  const [langModal, setLangModal] = useState(false);

  // ✅ SLIDES défini DANS le composant → se recalcule à chaque changement de langue
  const SLIDES = [
    {
      emoji: '🏥',
      title: t('dashboard.features.homecare',  'Soins à domicile'),
      desc:  t('welcome.subtitle', 'Accédez aux meilleurs professionnels de santé directement chez vous.'),
    },
    {
      emoji: '📋',
      title: t('dashboard.features.realtime',  'Suivi en temps réel'),
      desc:  t('dashboard.stats.appointments', 'Suivez vos demandes à chaque étape de votre prise en charge.'),
    },
    {
      emoji: '💬',
      title: t('dashboard.features.direct',    'Communication directe'),
      desc:  t('chat.emptySubtitle', 'Échangez directement avec votre professionnel via la messagerie.'),
    },
  ];

  const currentLang = LANGS.find(l => l.code === i18n.language) ?? LANGS[0];

  const changeLanguage = async (code: string) => {
    await i18n.changeLanguage(code);
    setLangModal(false);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Header ── */}
      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.header}
      >
        <View style={s.blob} />

        {/* 🌐 Bouton langue */}
        <TouchableOpacity style={s.langBtn} onPress={() => setLangModal(true)}>
          <Text style={s.langText}>
            {currentLang.flag} {currentLang.code.toUpperCase()} ▾
          </Text>
        </TouchableOpacity>

        {/* Logo */}
        <Image
          source={require('../../../../assets/logo/logo-2.png')}
          style={s.logo}
          resizeMode="contain"
        />

        {/* Slide icon */}
        <View style={s.iconBox}>
          <Text style={s.iconEmoji}>{SLIDES[slide].emoji}</Text>
        </View>

        <Text style={s.slideTitle}>{SLIDES[slide].title}</Text>
        <Text style={s.slideDesc}>{SLIDES[slide].desc}</Text>

        {/* Dots */}
        <View style={s.dots}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setSlide(i)}>
              <View style={[s.dot, i === slide && s.dotActive]} />
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      {/* ── Boutons ── */}
      <View style={s.actions}>
        <Btn
          variant="primary"
          size="lg"
          full
          onPress={() => navigation.navigate('Login')}
        >
          {t('welcome.login', 'Se connecter')}
        </Btn>

        <View style={{ height: 12 }} />

        <Btn
          variant="outline"
          size="lg"
          full
          onPress={() => navigation.navigate('Register')}
        >
          {t('welcome.register', 'Créer un compte')}
        </Btn>

        {/* À propos - Contact */}
        <View style={s.bottomBar}>
          <TouchableOpacity onPress={() => navigation.navigate('About')}>
            <Text style={s.barBtnText}>{t('welcome.about', 'À propos')}</Text>
          </TouchableOpacity>
          <Text style={s.barSep}>-</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Contact')}>
            <Text style={s.barBtnText}>{t('welcome.contact', 'Contact')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Modal sélecteur de langue ── */}
      <Modal
        visible={langModal}
        transparent
        animationType="fade"
        onRequestClose={() => setLangModal(false)}
      >
        <Pressable style={s.overlay} onPress={() => setLangModal(false)}>
          <Pressable style={s.langCard} onPress={e => e.stopPropagation()}>

            <Text style={s.langCardTitle}>{t('common.language', 'Choisir la langue')}</Text>

            {LANGS.map((lang) => {
              const isActive = lang.code === i18n.language;
              return (
                <TouchableOpacity
                  key={lang.code}
                  style={[s.langRow, isActive && s.langRowActive]}
                  onPress={() => changeLanguage(lang.code)}
                  activeOpacity={0.7}
                >
                  <Text style={s.langFlag}>{lang.flag}</Text>
                  <Text style={[s.langLabel, isActive && s.langLabelActive]}>
                    {lang.label}
                  </Text>
                  {isActive && (
                    <View style={s.checkBadge}>
                      <Text style={s.checkText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity style={s.cancelBtn} onPress={() => setLangModal(false)}>
              <Text style={s.cancelText}>{t('common.cancel', 'Annuler')}</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

// ─── Styles ───────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingTop: 44,
    paddingHorizontal: 24,
    paddingBottom: 36,
    alignItems: 'center',
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute',
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(5,196,220,0.08)',
    top: -40, right: -40,
  },

  langBtn: {
    position: 'absolute', top: 14, right: 18,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5,
  },
  langText: { fontSize: 11, fontFamily: FONT.bold, color: '#fff' },

  logo: { width: 180, height: 70, marginBottom: 28 },

  iconBox: {
    width: 88, height: 88, borderRadius: 28,
    backgroundColor: 'rgba(5,196,220,0.12)',
    borderWidth: 1.5, borderColor: 'rgba(5,196,220,0.3)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 18,
  },
  iconEmoji: { fontSize: 44 },

  slideTitle: {
    fontSize: 20, fontFamily: FONT.extraBold, color: '#fff',
    textAlign: 'center', marginBottom: 8,
  },
  slideDesc: {
    fontSize: 13, fontFamily: FONT.regular,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center', lineHeight: 20, maxWidth: 260,
  },

  dots: { flexDirection: 'row', gap: 6, marginTop: 20 },
  dot: {
    width: 6, height: 6, borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  dotActive: { width: 22, backgroundColor: C.primary },

  actions: { flex: 1, padding: 20, justifyContent: 'center' },

  bottomBar: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 8, marginTop: 20,
  },
  barBtnText: { fontSize: 12, fontFamily: FONT.regular, color: '#aab4c0' },
  barSep:     { fontSize: 12, color: '#aab4c0' },

  // Modal
  overlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
    paddingHorizontal: 16, paddingBottom: 32,
  },
  langCard: {
    backgroundColor: C.white, borderRadius: 24,
    paddingTop: 20, paddingHorizontal: 20, paddingBottom: 12,
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1, shadowRadius: 20, elevation: 20,
  },
  langCardTitle: {
    fontSize: 15, fontFamily: FONT.extraBold, color: C.text,
    textAlign: 'center', marginBottom: 18,
  },
  langRow: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 16,
    borderRadius: 14, marginBottom: 8,
    backgroundColor: C.bgMuted,
  },
  langRowActive: {
    backgroundColor: C.primary + '15',
    borderWidth: 1.5, borderColor: C.primary + '40',
  },
  langFlag:       { fontSize: 24, marginRight: 14 },
  langLabel:      { flex: 1, fontSize: 15, fontFamily: FONT.bold, color: C.text },
  langLabelActive:{ color: C.primary },
  checkBadge: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center',
  },
  checkText: { fontSize: 12, color: '#fff', fontFamily: FONT.bold },
  cancelBtn: { marginTop: 4, paddingVertical: 14, alignItems: 'center' },
  cancelText: { fontSize: 14, fontFamily: FONT.bold, color: C.muted },
});
