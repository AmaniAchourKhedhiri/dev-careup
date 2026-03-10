import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar, Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useTranslation } from 'react-i18next';
import i18n from '../../../i18n/i18n';
import Feather from 'react-native-vector-icons/Feather';
import Logo from '../../../ui/components/Logo';
import { Card } from '../../../ui/components/Card';
import { C, FONT } from '../../../theme/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = { About: undefined; Contact: undefined; [key: string]: undefined };
type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'About'> };

const LANGS = [
  { code: 'fr', display: 'FR', label: '🇫🇷 Français' },
  { code: 'en', display: 'EN', label: '🇬🇧 English'  },
  { code: 'ar', display: 'AR', label: '🇹🇳 عربي'     },
];

export default function AboutScreen({ navigation }: Props) {
  const { t } = useTranslation();
  const [showLang, setShowLang] = useState<boolean>(false);
  const currentDisplay = LANGS.find(l => l.code === i18n.language?.slice(0, 2))?.display ?? 'FR';

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    setShowLang(false);
  };

  const TOPICS = [
    { icon: '🫀', tag: t('about.topic0tag'), title: t('about.topic0title'), desc: t('about.topic0desc'), color: '#ff6584' },
    { icon: '🧠', tag: t('about.topic1tag'), title: t('about.topic1title'), desc: t('about.topic1desc'), color: '#6c63ff' },
    { icon: '💊', tag: t('about.topic2tag'), title: t('about.topic2title'), desc: t('about.topic2desc'), color: C.primary  },
    { icon: '🤱', tag: t('about.topic3tag'), title: t('about.topic3title'), desc: t('about.topic3desc'), color: '#f9a8d4' },
  ];

  const PARTNERS = [
    { name: t('about.partner0name'), type: t('about.partner0type'), icon: '🏥' },
    { name: t('about.partner1name'), type: t('about.partner1type'), icon: '🏨' },
    { name: t('about.partner2name'), type: t('about.partner2type'), icon: '🔬' },
    { name: t('about.partner3name'), type: t('about.partner3type'), icon: '🛡️' },
    { name: t('about.partner4name'), type: t('about.partner4type'), icon: '🏛️' },
    { name: t('about.partner5name'), type: t('about.partner5type'), icon: '💉' },
  ];

  const STATS: [string, string][] = [
    ['500+', t('about.statDoctors')],
    ['50K+', t('about.statPatients')],
    ['98%',  t('about.statSatisfied')],
    ['24/7', t('about.statSupport')],
  ];

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── En-tête ── */}
      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.header}
      >
        <View style={s.blob} />

        {/* Bouton retour */}
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Logo agrandi + centré */}
        <View style={s.logoWrap}>
          <Logo size={48} light />
        </View>

        {/* Titre + sous-titre restaurés */}
        <Text style={s.subtitle}>{t('about.subtitle')}</Text>

        {/* Stats — fond clair */}
        <View style={s.statsRow}>
          {STATS.map(([n, l]) => (
            <View key={l} style={s.statCard}>
              <Text style={s.statNum}>{n}</Text>
              <Text style={s.statLabel}>{l}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* ── Contenu scrollable ── */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.body}>
        {/* Section mission */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>{t('about.sectionMission')}</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        <Card style={{ marginBottom: 14, padding: 14 }}>
          <Text style={s.cardTitle}>{t('about.missionTitle')}</Text>
          <Text style={s.cardDesc}>{t('about.missionDesc')}</Text>
        </Card>

        {/* Santé & Bien-être */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>{t('about.sectionHealth')}</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        {TOPICS.map((tp, i) => (
          <View key={i} style={s.topicCard}>
            <View style={[s.topicBar, { backgroundColor: tp.color }]} />
            <View style={s.topicContent}>
              <View style={[s.topicIcon, { backgroundColor: tp.color + '15' }]}>
                <Text style={{ fontSize: 18 }}>{tp.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.topicTag, { color: tp.color }]}>{tp.tag}</Text>
                <Text style={s.topicTitle}>{tp.title}</Text>
                <Text style={s.topicDesc}>{tp.desc}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* Partenaires */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>{t('about.sectionPartners')}</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        <View style={s.partnersGrid}>
          {PARTNERS.map((p, i) => (
            <View key={i} style={s.partnerCard}>
              <View style={s.partnerIcon}>
                <Text style={{ fontSize: 20 }}>{p.icon}</Text>
              </View>
              <Text style={s.partnerName}>{p.name}</Text>
              <Text style={s.partnerType}>{p.type}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <LinearGradient
          colors={C.gradNavy}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={s.ctaBanner}
        >
          <Text style={{ fontSize: 32 }}>🤝</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>{t('about.ctaTitle')}</Text>
            <Text style={s.ctaDesc}>{t('about.ctaDesc')}</Text>
          </View>
          <TouchableOpacity style={s.ctaBtn} onPress={() => navigation.navigate('Contact')}>
            <Text style={s.ctaBtnText}>{t('about.ctaBtn')}</Text>
          </TouchableOpacity>
        </LinearGradient>
      </ScrollView>

      {/* Modal langue */}
      <Modal transparent visible={showLang} animationType="fade" onRequestClose={() => setShowLang(false)}>
        <TouchableOpacity style={s.overlay} onPress={() => setShowLang(false)} activeOpacity={1}>
          <View style={s.langModal}>
            {LANGS.map(l => (
              <TouchableOpacity
                key={l.code}
                style={[s.langItem, i18n.language?.startsWith(l.code) && s.langItemActive]}
                onPress={() => changeLang(l.code)}
              >
                <Text style={[s.langItemText, i18n.language?.startsWith(l.code) && { color: C.primary }]}>
                  {l.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },

  header: {
    paddingTop: 24,
    paddingHorizontal: 18,
    paddingBottom: 22,
    overflow: 'hidden',
    alignItems: 'center',       // tout centré
  },
  backBtn: {
    position: 'absolute',
    top: 14, left: 16,
    zIndex: 10,
    padding: 6,
  },
  blob: {
    position: 'absolute', top: -50, right: -50,
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(5,196,220,0.09)',
  },

  // Logo centré, agrandi
  logoWrap: {
    marginTop: 16,
    marginBottom: 20,
    alignItems: 'center',
  },

  // Stats — fond sombre semi-transparent pour contraste
  title:    { fontSize: 20, fontFamily: FONT.black,   color: '#fff', marginBottom: 4, textAlign: 'center' },
  subtitle: { fontSize: 12, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.60)', textAlign: 'left', alignSelf: 'flex-start', marginBottom: 14 },

  statsRow: { flexDirection: 'row', gap: 6, width: '100%' },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.20)',
    borderRadius: 10,
    paddingVertical: 7,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  statNum:   { fontSize: 13, fontFamily: FONT.black,    color: C.primary },
  statLabel: { fontSize: 8,  fontFamily: FONT.semiBold, color: 'rgba(255,255,255,0.65)', marginTop: 1 },

  body: { padding: 14, paddingBottom: 30 },

  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  sectionLine:   { width: 16, height: 2, backgroundColor: C.primary, borderRadius: 1 },
  sectionTitle:  { fontSize: 10, fontFamily: FONT.black, color: C.primary, letterSpacing: 2 },

  cardTitle: { fontSize: 13, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 6 },
  cardDesc:  { fontSize: 12, fontFamily: FONT.regular,   color: C.textMed,   lineHeight: 19 },

  topicCard:    { flexDirection: 'row', backgroundColor: C.white, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: C.border, marginBottom: 8, ...C.shadowCard },
  topicBar:     { width: 4 },
  topicContent: { flex: 1, flexDirection: 'row', padding: 12, gap: 10, alignItems: 'center' },
  topicIcon:    { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  topicTag:     { fontSize: 8,  fontFamily: FONT.black,     letterSpacing: 1, marginBottom: 1 },
  topicTitle:   { fontSize: 12, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 2 },
  topicDesc:    { fontSize: 11, fontFamily: FONT.regular,   color: C.muted,     lineHeight: 16 },

  partnersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  partnerCard:  { width: '31%', backgroundColor: C.white, borderRadius: 14, padding: 12, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: C.border, ...C.shadowCard },
  partnerIcon:  { width: 38, height: 38, borderRadius: 12, backgroundColor: C.primary + '10', alignItems: 'center', justifyContent: 'center' },
  partnerName:  { fontSize: 9, fontFamily: FONT.extraBold, color: C.secondary, textAlign: 'center' },
  partnerType:  { fontSize: 8, fontFamily: FONT.regular,   color: C.muted,     textAlign: 'center' },

  ctaBanner:   { borderRadius: 18, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center' },
  ctaTitle:    { fontSize: 12, fontFamily: FONT.extraBold, color: '#fff', marginBottom: 3 },
  ctaDesc:     { fontSize: 11, fontFamily: FONT.regular,   color: 'rgba(255,255,255,0.55)' },
  ctaBtn:      { backgroundColor: C.primary, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  ctaBtnText:  { fontSize: 11, fontFamily: FONT.extraBold, color: '#fff' },

  overlay:       { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-start', alignItems: 'flex-end', paddingTop: 100, paddingRight: 18 },
  langModal:     { backgroundColor: C.white, borderRadius: 12, overflow: 'hidden', minWidth: 130, borderWidth: 1, borderColor: C.border, ...C.shadowNavy },
  langItem:      { paddingHorizontal: 14, paddingVertical: 12 },
  langItemActive:{ backgroundColor: C.primary + '12' },
  langItemText:  { fontSize: 13, fontFamily: FONT.semiBold, color: C.text },
});
