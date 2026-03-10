import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, StyleSheet,
  SafeAreaView, StatusBar, ActivityIndicator, TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Feather from 'react-native-vector-icons/Feather';
import { useTranslation } from 'react-i18next';
import Logo from '../../../ui/components/Logo';
import { Card } from '../../../ui/components/Card';
import { C, FONT } from '../../../theme/colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type InfoCard = { icon: string; label: string; value: string; color: string };
type RootStackParamList = { Contact: undefined; [key: string]: undefined };
type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Contact'> };

export default function ContactScreen({ navigation }: Props) {
  const { t } = useTranslation();

  const INFOS: InfoCard[] = [
    { icon: '📞', label: t('contact.phone'),   value: t('contact.phoneValue'),   color: '#05C4DC' },
    { icon: '✉️', label: t('contact.email'),   value: t('contact.emailValue'),   color: '#6c63ff' },
    { icon: '📍', label: t('contact.address'), value: t('contact.addressValue'), color: '#ff6584' },
    { icon: '🕐', label: t('contact.hours'),   value: t('contact.hoursValue'),   color: '#f59e0b' },
  ];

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

        {/* Bouton retour — Feather comme les autres écrans */}
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Logo centré */}
        <View style={s.logoWrap}>
          <Logo size={40} light />
        </View>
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
          <Text style={s.sectionTitle}>{t('contact.sectionSend', 'CONTACTEZ-NOUS')}</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: C.border }} />
        </View>

        {/* Formulaire ou état envoyé */}
        {sent ? (
          <View style={s.successBox}>
            <Text style={{ fontSize: 44, marginBottom: 10 }}>✅</Text>
            <Text style={s.successTitle}>{t('contact.successTitle')}</Text>
            <TouchableOpacity
              style={s.newMsgBtn}
              onPress={() => { setSent(false); setName(''); setEmail(''); setSubject(''); setMsg(''); }}
            >
              <Text style={s.newMsgText}>{t('contact.newMessage')}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <Card style={{ padding: 16 }}>
            {/* Nom */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>{t('contact.name')} <Text style={{ color: C.error }}>*</Text></Text>
              <View style={s.inputRow}>
                <Feather name="user" size={15} color="#aaa" style={s.inputIcon} />
                <TextInput style={s.inputText} value={name} onChangeText={setName} placeholder={t('contact.namePlaceholder')} placeholderTextColor="#aaa" autoCorrect={false} />
              </View>
            </View>

            {/* Email */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>{t('contact.emailField')} <Text style={{ color: C.error }}>*</Text></Text>
              <View style={s.inputRow}>
                <Feather name="mail" size={15} color="#aaa" style={s.inputIcon} />
                <TextInput style={s.inputText} value={email} onChangeText={setEmail} placeholder={t('contact.emailPlaceholder')} placeholderTextColor="#aaa" keyboardType="email-address" autoCapitalize="none" />
              </View>
            </View>

            {/* Objet */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>{t('contact.subject')}</Text>
              <View style={s.inputRow}>
                <Feather name="edit-2" size={15} color="#aaa" style={s.inputIcon} />
                <TextInput style={s.inputText} value={subject} onChangeText={setSubject} placeholder={t('contact.subjectPlaceholder')} placeholderTextColor="#aaa" />
              </View>
            </View>

            {/* Textarea message */}
            <View style={s.msgWrapper}>
              <Text style={s.msgLabel}>
                {t('contact.message')} <Text style={{ color: C.error }}>*</Text>
              </Text>
              <TextInput
                value={msg}
                onChangeText={setMsg}
                placeholder={t('contact.messagePlaceholder')}
                placeholderTextColor={C.muted}
                multiline
                numberOfLines={5}
                style={s.msgInput}
                textAlignVertical="top"
              />
            </View>

            {/* Bouton envoyer */}
            <TouchableOpacity onPress={handleSend} disabled={!isValid || loading} activeOpacity={0.85}>
              <LinearGradient
                colors={isValid ? C.gradPrimary : [C.bgMuted, C.bgMuted]}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={s.sendBtn}
              >
                {loading
                  ? <ActivityIndicator size="small" color="#fff" />
                  : <Text style={[s.sendBtnText, !isValid && { color: C.muted }]}>
                      {t('contact.send', 'Envoyer')}
                    </Text>}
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
    paddingTop: 16,
    paddingHorizontal: 24,
    paddingBottom: 28,
    overflow: 'hidden',
    alignItems: 'center',   // tout centré
  },
  blob: {
    position: 'absolute', top: -50, right: -50,
    width: 180, height: 180, borderRadius: 90,
    backgroundColor: 'rgba(5,196,220,0.08)',
  },

  // Bouton retour — flèche Feather positionnée absolue
  backBtn: {
    position: 'absolute',
    top: 14, left: 16,
    zIndex: 10,
    padding: 6,
  },

  // Logo centré
  logoWrap: {
    marginTop: 20,
    marginBottom: 10,
    alignItems: 'center',
  },

  body: { padding: 14, paddingBottom: 30 },

  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  infoCard: {
    width: '47.5%', backgroundColor: C.white,
    borderRadius: 14, padding: 12,
    flexDirection: 'row', alignItems: 'center', gap: 9,
    borderWidth: 1, borderColor: C.border, ...C.shadowCard,
  },
  infoIcon:  { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  infoLabel: { fontSize: 9,  fontFamily: FONT.extraBold, color: C.muted,     textTransform: 'uppercase', letterSpacing: 0.5 },
  infoValue: { fontSize: 10, fontFamily: FONT.extraBold, color: C.secondary, marginTop: 2, lineHeight: 14 },

  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  sectionLine:   { width: 16, height: 2, backgroundColor: C.primary, borderRadius: 1 },
  sectionTitle:  { fontSize: 9, fontFamily: FONT.black, color: C.primary, letterSpacing: 2 },

  fieldWrap:  { marginBottom: 14 },
  fieldLabel: { fontSize: 11, fontFamily: FONT.bold, color: C.textMed, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.4 },
  inputRow:   { flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 14 },
  inputIcon:  { marginRight: 10 },
  inputText:  { flex: 1, fontFamily: FONT.regular, fontSize: 14, color: C.text, paddingVertical: 13 },

  msgWrapper: { marginBottom: 16 },
  msgLabel: { fontSize: 11, fontFamily: FONT.bold, color: C.textMed, marginBottom: 5, textTransform: 'uppercase' },
  msgInput: {
    backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border,
    borderRadius: 12, padding: 12,
    fontSize: 13, fontFamily: FONT.regular, color: C.text, minHeight: 110,
  },

  sendBtn:     { borderRadius: 13, paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  sendBtnText: { fontSize: 14, fontFamily: FONT.extraBold, color: '#fff' },

  successBox:   { backgroundColor: C.successBg, borderWidth: 1.5, borderColor: C.success + '44', borderRadius: 18, padding: 28, alignItems: 'center' },
  successTitle: { fontSize: 15, fontFamily: FONT.extraBold, color: C.success, marginBottom: 16 },
  newMsgBtn:    { backgroundColor: C.primary, borderRadius: 11, paddingHorizontal: 22, paddingVertical: 10 },
  newMsgText:   { fontSize: 12, fontFamily: FONT.extraBold, color: '#fff' },
});

export { ContactScreen };
