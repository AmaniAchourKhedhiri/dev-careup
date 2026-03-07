import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Logo from '../../../ui/components/Logo';
import Btn from '../../../ui/components/Btn';
import { C, FONT } from '../../../theme/colors';


// ─── Types ─────────────────────────────────────────
type Slide = {
  emoji: string;
  title: string;
  desc: string;
};

type WelcomeScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

// ─── Données ─────────────────────────────────────────
const SLIDES: Slide[] = [
  {
    emoji: '🏥',
    title: 'Soins à domicile',
    desc:  'Accédez aux meilleurs professionnels de santé directement chez vous, à toute heure.',
  },
  {
    emoji: '📋',
    title: 'Suivi en temps réel',
    desc:  'Suivez vos demandes et restez informé à chaque étape de votre prise en charge.',
  },
  {
    emoji: '💬',
    title: 'Communication directe',
    desc:  'Échangez directement avec votre professionnel via la messagerie intégrée.',
  },
];

// ─── Composant ─────────────────────────────────────────
const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const [slide, setSlide] = useState<number>(0);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── En-tête avec slides ── */}
      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.header}
      >
        {/* Blob décoratif */}
        <View style={s.blob} />

      <View style={{ marginBottom: 28 }}>
  <Image
    source={require("../../../../assets/logo/logo-2.png")}
    style={{ width: 120, height: 40, resizeMode: "contain" }}
  />
</View>
        {/* Icône slide */}
        <View style={s.iconBox}>
          <Text style={{ fontSize: 44 }}>{SLIDES[slide].emoji}</Text>
        </View>

        <Text style={s.slideTitle}>{SLIDES[slide].title}</Text>
        <Text style={s.slideDesc}>{SLIDES[slide].desc}</Text>

        {/* Points de pagination */}
        <View style={s.dots}>
          {SLIDES.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => setSlide(i)}>
              <View style={[s.dot, i === slide && s.dotActive]} />
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      {/* ── Boutons d'action ── */}
      <View style={s.actions}>
        <Btn
          variant="primary"
          size="lg"
          full
          icon="→"
          onPress={() => navigation.navigate('Login')}
        >
          Se connecter
        </Btn>

        <View style={{ height: 12 }} />

        <Btn
          variant="outline"
          size="lg"
          full
          onPress={() => navigation.navigate('Register')}
        >
          Créer un compte
        </Btn>

        {/* Barre À propos | Contact | 🌐 FR */}
        <View style={s.bottomBar}>
          <TouchableOpacity style={s.barBtn} onPress={() => navigation.navigate('About')}>
            <Text style={s.barBtnText}>À propos</Text>
          </TouchableOpacity>

          <View style={s.separator} />

          <TouchableOpacity style={s.barBtn} onPress={() => navigation.navigate('Contact')}>
            <Text style={s.barBtnText}>Contact</Text>
          </TouchableOpacity>

          <View style={s.separator} />

          <TouchableOpacity style={s.barBtn}>
            <Text style={[s.barBtnText, { color: C.muted }]}>🌐 FR ▾</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

// ─── Styles ─────────────────────────────────────────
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
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(5,196,220,0.08)',
    top: -40,
    right: -40,
  },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 28,
    backgroundColor: 'rgba(5,196,220,0.12)',
    borderWidth: 1.5,
    borderColor: 'rgba(5,196,220,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  slideTitle: {
    fontSize: 20,
    fontFamily: FONT.extraBold,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  slideDesc: {
    fontSize: 13,
    fontFamily: FONT.regular,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 260,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 20,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  dotActive: {
    width: 22,
    backgroundColor: C.primary,
  },

  actions: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  bottomBar: {
    flexDirection: 'row',
    marginTop: 16,
    backgroundColor: C.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    overflow: 'hidden',
    ...C.shadowCard,
  },
  barBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  barBtnText: {
    fontSize: 13,
    fontFamily: FONT.bold,
    color: C.secondary,
  },
  separator: {
    width: 1,
    backgroundColor: C.border,
  },
});