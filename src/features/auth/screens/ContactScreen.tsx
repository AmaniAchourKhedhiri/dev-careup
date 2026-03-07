import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
  SafeAreaView, StatusBar, ActivityIndicator, TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Logo from '../../../ui/components/Logo';
import Input from '../../../ui/components/AppInput';
import { Card } from '../../../ui/components/Card';
import { C, FONT } from '../../../theme/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type InfoCard = {
  icon: string;
  label: string;
  value: string;
  color: string;
};

type RootStackParamList = {
  Contact: undefined;
  [key: string]: undefined;
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Contact'>;
};

const INFOS: InfoCard[] = [
  { icon: '📞', label: 'Téléphone', value: '+216 71 000 000', color: '#05C4DC' },
  { icon: '✉️', label: 'Email',     value: 'contact@careup.tn', color: '#6c63ff' },
  { icon: '📍', label: 'Adresse',   value: 'Tunis, Tunisie',   color: '#ff6584' },
  { icon: '🕐', label: 'Horaires',  value: 'Lun–Ven 08h–18h', color: '#f59e0b' },
];

export default function ContactScreen({ navigation }: Props) {
  const [name,    setName]    = useState<string>('');
  const [email,   setEmail]   = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [msg,     setMsg]     = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [sent,    setSent]    = useState<boolean>(false);

  const handleSend = () => {
    if (!name || !email || !msg) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  };

  const isValid = !!name && !!email && !!msg;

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
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>‹</Text>
        </TouchableOpacity>
        <View style={{ marginBottom: 12 }}><Logo size={30} light /></View>
        <Text style={s.title}>Contactez-nous</Text>
        <Text style={s.subtitle}>Réponse sous 24h · Support 7j/7</Text>
      </LinearGradient>

      {/* ── Contenu ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.body}
      >
        {/* Cartes infos 2×2 */}
        <View style={s.infoGrid}>
          {INFOS.map((ci, i) => (
            <View key={i} style={s.infoCard}>
              <View style={[s.infoIcon, { backgroundColor: ci.color + '15' }]}>
                <Text style={{ fontSize: 16 }}>{ci.icon}</Text>
              </View>
              <View>
                <Text style={s.infoLabel}>{ci.label}</Text>
                <Text style={s.infoValue}>{ci.value}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Titre section */}
        <View style={s.sectionHeader}>
          <View style={s.sectionLine} />
          <Text style={s.sectionTitle}>ENVOYER UN MESSAGE</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        {/* Formulaire ou état envoyé */}
        {sent ? (
          <View style={s.successBox}>
            <Text style={{ fontSize: 44, marginBottom: 10 }}>✅</Text>
            <Text style={s.successTitle}>Message envoyé !</Text>
            <Text style={s.successDesc}>Notre équipe vous répondra dans les 24h.</Text>
            <TouchableOpacity
              style={s.newMsgBtn}
              onPress={() => { setSent(false); setName(''); setEmail(''); setSubject(''); setMsg(''); }}
            >
              <Text style={s.newMsgText}>Nouveau message</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Card style={{ padding: 16 }}>
            <AppInput label="Nom complet"  icon="👤" placeholder="Votre nom..."       value={name}    onChangeText={setName}    required />
            <AppInput label="Email"        icon="✉️" placeholder="votre@email.com"    value={email}   onChangeText={setEmail}   required keyboardType="email-address" />
            <AppInput label="Sujet"        icon="📌" placeholder="Objet du message..." value={subject} onChangeText={setSubject} />

            {/* Textarea message */}
            <View style={s.msgWrapper}>
              <Text style={s.msgLabel}>Message <Text style={{ color: C.error }}>*</Text></Text>
              <TextInput
                value={msg}
                onChangeText={setMsg}
                placeholder="Décrivez votre demande..."
                placeholderTextColor={C.muted}
                multiline
                numberOfLines={5}
                style={s.msgInput}
                textAlignVertical="top"
              />
            </View>

            {/* Bouton envoyer */}
            <TouchableOpacity
              onPress={handleSend}
              disabled={!isValid || loading}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={isValid ? C.gradPrimary : [C.bgMuted, C.bgMuted]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={s.sendBtn}
              >
                {loading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={[s.sendBtnText, !isValid && { color: C.muted }]}>
                    ✈️  Envoyer le message
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 28,
    overflow: 'hidden',
  },
  blob: {
    position: 'absolute', top: -50, right: -50,
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(5,196,220,0.08)',
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 18,
  },
  backIcon: { fontSize: 22, color: '#fff', lineHeight: 26 },
  title:    { fontSize: 22, fontFamily: FONT.black,   color: '#fff',                    marginBottom: 3 },
  subtitle: { fontSize: 12, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },

  body: { padding: 14, paddingBottom: 30 },

  infoGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20,
  },
  infoCard: {
    width: '47.5%',
    backgroundColor: C.white,
    borderRadius: 14, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9,
    borderWidth: 1, borderColor: C.border,
    ...C.shadowCard,
  },
  infoIcon: {
    width: 34, height: 34, borderRadius: 11,
    alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  infoLabel: { fontSize: 9,  fontFamily: FONT.extraBold, color: C.muted,     textTransform: 'uppercase', letterSpacing: 0.5 },
  infoValue: { fontSize: 10, fontFamily: FONT.extraBold, color: C.secondary, marginTop: 2, lineHeight: 14 },

  sectionHeader: {
    flexDirection: 'row', alignItems: 'center',
    gap: 8, marginBottom: 14,
  },
  sectionLine:  { width: 16, height: 2, backgroundColor: C.primary, borderRadius: 1 },
  sectionTitle: { fontSize: 10, fontFamily: FONT.black, color: C.primary, letterSpacing: 2 },

  msgWrapper:  { marginBottom: 16 },
  msgLabel: {
    fontSize: 11, fontFamily: FONT.bold, color: C.textMed,
    marginBottom: 5, textTransform: 'uppercase',
  },
  msgInput: {
    backgroundColor: C.white,
    borderWidth: 1.5, borderColor: C.border,
    borderRadius: 12, padding: 12,
    fontSize: 13, fontFamily: FONT.regular, color: C.text,
    minHeight: 110,
  },

  sendBtn: {
    borderRadius: 13, paddingVertical: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  sendBtnText: { fontSize: 14, fontFamily: FONT.extraBold, color: '#fff' },

  successBox: {
    backgroundColor: C.successBg,
    borderWidth: 1.5, borderColor: C.success + '44',
    borderRadius: 18, padding: 28, alignItems: 'center',
  },
  successTitle: { fontSize: 15, fontFamily: FONT.extraBold, color: C.success,  marginBottom: 6 },
  successDesc:  { fontSize: 12, fontFamily: FONT.regular,   color: C.textMed,  marginBottom: 16, textAlign: 'center' },
  newMsgBtn: {
    backgroundColor: C.primary, borderRadius: 11,
    paddingHorizontal: 22, paddingVertical: 10,
  },
  newMsgText: { fontSize: 12, fontFamily: FONT.extraBold, color: '#fff' },
});

// Named export alias for AuthStack
export { ContactScreen };
