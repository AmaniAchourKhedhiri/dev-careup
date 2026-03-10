import React, { useEffect, useRef, useState } from 'react';
import {
  View, Text, StyleSheet, Animated,
  StatusBar, Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { C, FONT } from '../../../theme/colors';

type SplashScreenProps = {
  navigation: {
    replace: (screen: string) => void;
  };
};

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
  const [progress, setProgress] = useState<number>(0);
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 900, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();

    let p = 0;
    const interval = setInterval(() => {
      p += 4;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => navigation.replace('Welcome'), 200);
      }
    }, 70);

    return () => clearInterval(interval);
  }, [fadeAnim, slideAnim, navigation]);

  return (
    <LinearGradient
      colors={C.gradNavy}
      start={{ x: 0, y: 0 }}
      end={{ x: 0.6, y: 1 }}
      style={s.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Cercles décoratifs ── */}
      <View style={[s.blob, { width: 200, height: 200, top: -60,   left: -50,  backgroundColor: 'rgba(5,196,220,0.07)' }]} />
      <View style={[s.blob, { width: 160, height: 160, bottom: 60, right: -40, backgroundColor: 'rgba(5,196,220,0.05)' }]} />

      {/* ── Contenu central ── */}
      <Animated.View style={[s.center, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>

        {/* Logo */}
        <Image
          source={require("../../../../assets/logo/logo-2.png")}
          style={s.logo}
          resizeMode="contain"
        />


        {/* Barre de progression */}
        <View style={s.barTrack}>
          <View style={[s.barFill, { width: `${progress}%` }]} />
        </View>
        <Text style={s.loadingText}>
          {progress < 100 ? 'Chargement...' : 'Prêt !'}
        </Text>

      </Animated.View>

   

    </LinearGradient>
  );
};

export default SplashScreen;

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  center: {
    alignItems: 'center',
    gap: 16,
  },
  logo: {
    width: 200,
    height: 80,
  },
  subtitle: {
    fontSize: 12,
    fontFamily: FONT.bold,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 4,
    textTransform: 'uppercase',

  },
  barTrack: {
    width: 180,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 8,
  },
  barFill: {
    height: '100%',
    backgroundColor: '#05C4DC',
    borderRadius: 2,
  },
  loadingText: {
    fontSize: 10,
    fontFamily: FONT.semiBold,
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: 1,
  },
  version: {
    position: 'absolute',
    bottom: 28,
    fontSize: 10,
    fontFamily: FONT.regular,
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 1,
  },
});
