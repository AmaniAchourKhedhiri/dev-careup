import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  StyleSheet, SafeAreaView, StatusBar, Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Logo from '../../../ui/components/Logo';
import { Card } from '../../../ui/components/Card';
import { C, FONT } from '../../../theme/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Topic = {
  icon: string;
  tag: string;
  title: string;
  desc: string;
  color: string;
};

type Partner = {
  name: string;
  type: string;
  icon: string;
};

type Lang = {
  code: string;
  label: string;
};

type StatsItem = [string, string];

type RootStackParamList = {
  About: undefined;
  Contact: undefined;
  [key: string]: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'About'>;
};

const TOPICS: Topic[] = [
  { icon: '🫀', tag: 'CARDIOLOGIE',  title: 'Prendre soin de votre cœur', desc: "L'activité physique régulière réduit les risques cardiovasculaires de 35%.", color: '#ff6584' },
  { icon: '🧠', tag: 'NEUROLOGIE',   title: 'Santé mentale, notre priorité', desc: 'CareUp intègre un suivi psychologique pour patients et soignants.', color: '#6c63ff' },
  { icon: '💊', tag: 'PRÉVENTION',   title: 'Médicaments & suivi thérapeutique', desc: "Rappels intelligents pour ne jamais manquer vos prises de médicaments.", color: C.primary },
  { icon: '🤱', tag: 'MATERNITÉ',    title: 'Suivi grossesse & post-natal', desc: 'Sages-femmes qualifiées à domicile, de la grossesse au post-natal.', color: '#f9a8d4' },
];

const PARTNERS: Partner[] = [
  { name: 'Clinique Hannibal', type: 'Clinique', icon: '🏥' },
  { name: 'CHU La Rabta',      type: 'Hôpital', icon: '🏨' },
  { name: 'LaboPharma TN',     type: 'Laboratoire', icon: '🔬' },
  { name: 'SantéPlus',         type: 'Assurance', icon: '🛡️' },
  { name: 'CNAM',              type: 'Caisse nat.', icon: '🏛️' },
  { name: 'MedExpress',        type: 'Pharmacie', icon: '💉' },
];

const LANGS: Lang[] = [
  { code: 'FR', label: '🇫🇷 Français' },
  { code: 'EN', label: '🇬🇧 English'  },
  { code: 'AR', label: '🇹🇳 عربي'     },
];

const STATS: StatsItem[] = [
  ['500+','Médecins'], ['50K+','Patients'], ['98%','Satisfaits'], ['24/7','Support'],
];

export default function AboutScreen({ navigation }: Props) {
  const [lang, setLang] = useState<string>('FR');
  const [showLang, setShowLang] = useState<boolean>(false);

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

        {/* Top row: back + langue */}
        <View style={s.topRow}>
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backIcon}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.langBtn} onPress={() => setShowLang(true)}>
            <Text style={s.langText}>🌐 {lang} ▾</Text>
          </TouchableOpacity>
        </View>

        {/* Logo */}
        <View style={{ marginBottom: 12 }}><Logo size={30} light /></View>
        <Text style={s.title}>À propos de nous</Text>
        <Text style={s.subtitle}>Connecter patients et soignants en Tunisie</Text>

        {/* Stats */}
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
        {/* Section titre */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>NOTRE MISSION</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        <Card style={{ marginBottom: 14, padding: 14 }}>
          <Text style={s.cardTitle}>Soins accessibles à tous</Text>
          <Text style={s.cardDesc}>
            CareUp révolutionne l'accès aux soins en Tunisie en connectant patients et
            professionnels qualifiés — des soins rapides, de qualité, pour chaque famille.
          </Text>
        </Card>

        {/* Santé & Bien-être */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>SANTÉ & BIEN-ÊTRE</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        {TOPICS.map((t, i) => (
          <View key={i} style={s.topicCard}>
            <View style={[s.topicBar, { backgroundColor: t.color }]} />
            <View style={s.topicContent}>
              <View style={[s.topicIcon, { backgroundColor: t.color + '15' }]}>
                <Text style={{ fontSize: 18 }}>{t.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.topicTag, { color: t.color }]}>{t.tag}</Text>
                <Text style={s.topicTitle}>{t.title}</Text>
                <Text style={s.topicDesc}>{t.desc}</Text>
              </View>
            </View>
          </View>
        ))}

        {/* Partenaires */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>NOS PARTENAIRES</Text>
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

        {/* CTA Devenir partenaire */}
        <LinearGradient
          colors={C.gradNavy}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={s.ctaBanner}
        >
          <Text style={{ fontSize: 32 }}>🤝</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.ctaTitle}>Devenez partenaire</Text>
            <Text style={s.ctaDesc}>Rejoignez notre réseau de professionnels agréés.</Text>
          </View>
          <TouchableOpacity style={s.ctaBtn} onPress={() => navigation.navigate('Contact')}>
            <Text style={s.ctaBtnText}>Contact →</Text>
          </TouchableOpacity>
        </LinearGradient>
      </ScrollView>

      {/* ── Modal langue ── */}
      <Modal transparent visible={showLang} animationType="fade" onRequestClose={() => setShowLang(false)}>
        <TouchableOpacity style={s.overlay} onPress={() => setShowLang(false)} activeOpacity={1}>
          <View style={s.langModal}>
            {LANGS.map(l => (
              <TouchableOpacity
                key={l.code}
                style={[s.langItem, lang === l.code && s.langItemActive]}
                onPress={() => { setLang(l.code); setShowLang(false); }}
              >
                <Text style={[s.langItemText, lang === l.code && { color: C.primary }]}>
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

// Les styles restent inchangés
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  header: {
    paddingTop: 20,
    paddingHorizontal: 18,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  blob: { position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(5,196,220,0.09)' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  backBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 22, color: '#fff', lineHeight: 26 },
  langBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  langText: { fontSize: 11, fontFamily: FONT.extraBold, color: '#fff' },
  title: { fontSize: 20, fontFamily: FONT.black, color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 12, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },
  statsRow: { flexDirection: 'row', gap: 6, marginTop: 14 },
  statCard: { flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 8, alignItems: 'center' },
  statNum: { fontSize: 13, fontFamily: FONT.black, color: C.primary },
  statLabel: { fontSize: 9, fontFamily: FONT.semiBold, color: 'rgba(255,255,255,0.45)', marginTop: 1 },
  body: { padding: 14, paddingBottom: 30 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  sectionLine: { width: 16, height: 2, backgroundColor: C.primary, borderRadius: 1 },
  sectionTitle: { fontSize: 10, fontFamily: FONT.black, color: C.primary, letterSpacing: 2 },
  cardTitle: { fontSize: 13, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 6 },
  cardDesc: { fontSize: 12, fontFamily: FONT.regular, color: C.textMed, lineHeight: 19 },
  topicCard: { flexDirection: 'row', backgroundColor: C.white, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: C.border, marginBottom: 8, ...C.shadowCard },
  topicBar: { width: 4 },
  topicContent: { flex: 1, flexDirection: 'row', padding: 12, gap: 10, alignItems: 'center' },
  topicIcon: { width: 36, height: 36, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  topicTag: { fontSize: 8, fontFamily: FONT.black, letterSpacing: 1, marginBottom: 1 },
  topicTitle: { fontSize: 12, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 2 },
  topicDesc: { fontSize: 11, fontFamily: FONT.regular, color: C.muted, lineHeight: 16 },
  partnersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  partnerCard: { width: '31%', backgroundColor: C.white, borderRadius: 14, padding: 12, alignItems: 'center', gap: 6, borderWidth: 1, borderColor: C.border, ...C.shadowCard },
  partnerIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: C.primary + '10', alignItems: 'center', justifyContent: 'center' },
  partnerName: { fontSize: 9, fontFamily: FONT.extraBold, color: C.secondary, textAlign: 'center' },
  partnerType: { fontSize: 8, fontFamily: FONT.regular, color: C.muted, textAlign: 'center' },
  ctaBanner: { borderRadius: 18, padding: 16, flexDirection: 'row', gap: 12, alignItems: 'center' },
  ctaTitle: { fontSize: 12, fontFamily: FONT.extraBold, color: '#fff', marginBottom: 3 },
  ctaDesc: { fontSize: 11, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },
  ctaBtn: { backgroundColor: C.primary, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  ctaBtnText: { fontSize: 11, fontFamily: FONT.extraBold, color: '#fff' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-start', alignItems: 'flex-end', paddingTop: 100, paddingRight: 18 },
  langModal: { backgroundColor: C.white, borderRadius: 12, overflow: 'hidden', minWidth: 130, borderWidth: 1, borderColor: C.border, ...C.shadowNavy },
  langItem: { paddingHorizontal: 14, paddingVertical: 12 },
  langItemActive: { backgroundColor: C.primary + '12' },
  langItemText: { fontSize: 13, fontFamily: FONT.semiBold, color: C.text },
});