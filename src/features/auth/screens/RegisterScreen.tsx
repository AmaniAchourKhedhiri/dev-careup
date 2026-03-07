import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, StatusBar, Alert, ActivityIndicator,
  Modal, FlatList, TextInput,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { C, FONT } from '../../../theme/colors';
import Btn from '../../../ui/components/Btn';
import AppInput from '../../../ui/components/AppInput';
import { GOVERNORATES, DELEGATIONS } from '../../../data/tunisiaGeo';
import { registerPatientApi, registerProApi } from '../authApi';

type Props = NativeStackScreenProps<any, 'Register'>;

const PROFESSIONS = ['Infirmier(ère)', 'Kinésithérapeute', 'Aide-soignant(e)', 'Sage-femme'];

function SelectModal({
  visible, title, items, onSelect, onClose,
}: { visible: boolean; title: string; items: { id: string; name: string }[]; onSelect: (item: { id: string; name: string }) => void; onClose: () => void }) {
  const [q, setQ] = useState('');
  const filtered = items.filter(i => i.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={sm.overlay} onPress={onClose} activeOpacity={1} />
      <View style={sm.sheet}>
        <Text style={sm.title}>{title}</Text>
        <TextInput value={q} onChangeText={setQ} placeholder="Rechercher..." style={sm.search} placeholderTextColor={C.muted} />
        <FlatList
          data={filtered} keyExtractor={i => i.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={sm.item} onPress={() => { onSelect(item); onClose(); }}>
              <Text style={sm.itemText}>{item.name}</Text>
            </TouchableOpacity>
          )}
          style={{ maxHeight: 300 }}
        />
      </View>
    </Modal>
  );
}

export default function RegisterScreen({ navigation }: Props) {
  const [tab, setTab] = useState<'patient' | 'pro'>('patient');
  const [loading, setLoading] = useState(false);

  // Shared
  const [phone,     setPhone]    = useState('');
  const [email,     setEmail]    = useState('');
  const [pass,      setPass]     = useState('');
  const [confirm,   setConfirm]  = useState('');
  const [dob,       setDob]      = useState('');
  const [gender,    setGender]   = useState<'MALE'|'FEMALE'|''>('');
  const [gov,       setGov]      = useState<{ id: string; name: string } | null>(null);
  const [del,       setDel]      = useState<{ id: string; name: string } | null>(null);
  const [accepted,  setAccepted] = useState(false);

  // Patient only
  const [prenom, setPrenom] = useState('');
  const [nom,    setNom]    = useState('');

  // Pro only
  const [fullName,   setFullName]   = useState('');
  const [profession, setProfession] = useState<{ id: string; name: string } | null>(null);

  // Modal states
  const [showGov,  setShowGov]  = useState(false);
  const [showDel,  setShowDel]  = useState(false);
  const [showProf, setShowProf] = useState(false);

  const delegations = gov ? DELEGATIONS.filter(d => d.governorateId === gov.id) : [];

  const handleRegister = async () => {
    if (!accepted) { Alert.alert('CGU', "Vous devez accepter les conditions d'utilisation"); return; }
    if (pass !== confirm) { Alert.alert('Erreur', 'Les mots de passe ne correspondent pas'); return; }
    if (!gov || !del) { Alert.alert('Erreur', 'Gouvernorat et délégation requis'); return; }

    const common = {
      date_of_birth: dob, phone, email,
      password: pass, password_confirmation: confirm,
      gender: gender as 'MALE' | 'FEMALE',
      governorate: gov.name, delegation: del.name,
    };

    setLoading(true);
    try {
      if (tab === 'patient') {
        await registerPatientApi({ ...common, firstName: prenom, lastName: nom });
      } else {
        if (!profession) { Alert.alert('Erreur', 'La profession est requise'); setLoading(false); return; }
        await registerProApi({
          ...common, fullName,
          profession: profession.name,
          diplomaFile: { uri: '', name: '', type: '' }, // placeholder — implement file picker
        });
      }
      Alert.alert('Succès', 'Inscription réussie ! Vous pouvez vous connecter.');
      navigation.navigate('Login');
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Erreur lors de l\'inscription';
      Alert.alert('Erreur', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      <LinearGradient colors={C.gradNavy} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={s.header}>
        <View style={s.blob} />
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>‹</Text>
        </TouchableOpacity>
       <View style={{ marginBottom: 14 }}>
  <Image
    source={require("../../../../assets/logo/logo-2.png")}
    style={{ width: 120, height: 38, resizeMode: "contain" }}
  />
</View>
        <Text style={s.title}>Inscription</Text>
        
      </LinearGradient>

      {/* Onglets Patient / Pro */}
      <View style={s.tabBar}>
        <View style={s.tabSwitch}>
          {([['patient', '🧑‍⚕️ Patient'], ['pro', '🩺 Professionnel']] as const).map(([id, label]) => (
            <TouchableOpacity key={id} onPress={() => setTab(id)} style={[s.tabBtn, tab === id && s.tabBtnActive]}>
              <Text style={[s.tabText, tab === id && s.tabTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={s.form}>

        {tab === 'patient' ? (
          <View style={s.row2}>
            <View style={{ flex: 1 }}>
              <AppInput label="Prénom" placeholder="Jean" value={prenom} onChangeText={setPrenom} required />
            </View>
            <View style={{ width: 10 }} />
            <View style={{ flex: 1 }}>
              <AppInput label="Nom" placeholder="Dupont" value={nom} onChangeText={setNom} required />
            </View>
          </View>
        ) : (
          <AppInput label="Nom complet" placeholder="Jean Dupont" value={fullName} onChangeText={setFullName} required />
        )}

        <AppInput label="Date de naissance" icon="📅" placeholder="YYYY-MM-DD" value={dob} onChangeText={setDob} required />
        <AppInput label="Téléphone" icon="📱" keyboardType="phone-pad" placeholder="9X XXX XXX" value={phone} onChangeText={setPhone} required />
        <AppInput label="Email" icon="✉️" keyboardType="email-address" placeholder="email@exemple.com" value={email} onChangeText={setEmail} autoCapitalize="none" required />

        <View style={s.row2}>
          <View style={{ flex: 1 }}>
            <AppInput label="Mot de passe" placeholder="••••••••" value={pass} onChangeText={setPass} password required />
          </View>
          <View style={{ width: 10 }} />
          <View style={{ flex: 1 }}>
            <AppInput label="Confirmer" placeholder="••••••••" value={confirm} onChangeText={setConfirm} password required />
          </View>
        </View>

        {/* Genre */}
        <View style={s.fieldBlock}>
          <Text style={s.fieldLabel}>Genre <Text style={{ color: C.error }}>*</Text></Text>
          <View style={s.row2}>
            {(['MALE', 'FEMALE'] as const).map(g => (
              <TouchableOpacity key={g} style={[s.genderBtn, gender === g && s.genderBtnActive]} onPress={() => setGender(g)}>
                <Text style={[s.genderText, gender === g && s.genderTextActive]}>
                  {g === 'MALE' ? '👨 Masculin' : '👩 Féminin'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Gouvernorat */}
        <View style={s.fieldBlock}>
          <Text style={s.fieldLabel}>Gouvernorat <Text style={{ color: C.error }}>*</Text></Text>
          <TouchableOpacity style={s.selectBtn} onPress={() => setShowGov(true)}>
            <Text style={gov ? s.selectValue : s.selectPlaceholder}>{gov ? gov.name : 'Sélectionner...'}</Text>
            <Text style={{ color: C.muted }}>▾</Text>
          </TouchableOpacity>
        </View>

        {/* Délégation */}
        <View style={s.fieldBlock}>
          <Text style={s.fieldLabel}>Délégation <Text style={{ color: C.error }}>*</Text></Text>
          <TouchableOpacity style={[s.selectBtn, !gov && { opacity: 0.5 }]} onPress={() => gov && setShowDel(true)} disabled={!gov}>
            <Text style={del ? s.selectValue : s.selectPlaceholder}>{del ? del.name : 'Sélectionner...'}</Text>
            <Text style={{ color: C.muted }}>▾</Text>
          </TouchableOpacity>
        </View>

        {/* Profession (Pro only) */}
        {tab === 'pro' && (
          <View style={s.fieldBlock}>
            <Text style={s.fieldLabel}>Profession <Text style={{ color: C.error }}>*</Text></Text>
            <TouchableOpacity style={s.selectBtn} onPress={() => setShowProf(true)}>
              <Text style={profession ? s.selectValue : s.selectPlaceholder}>{profession ? profession.name : 'Sélectionner...'}</Text>
              <Text style={{ color: C.muted }}>▾</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* CGU */}
        <TouchableOpacity style={s.checkRow} onPress={() => setAccepted(v => !v)} activeOpacity={0.7}>
          <View style={[s.checkbox, accepted && s.checkboxChecked]}>
            {accepted && <Text style={{ color: '#fff', fontSize: 10 }}>✓</Text>}
          </View>
          <Text style={s.checkText}>
            J'accepte les{' '}
            <Text style={{ color: C.primary, fontFamily: FONT.bold }} onPress={() => navigation.navigate('Cgu')}>
              conditions d'utilisation
            </Text>
            {' '}et la{' '}
            <Text style={{ color: C.primary, fontFamily: FONT.bold }} onPress={() => navigation.navigate('Legal')}>
              politique de confidentialité
            </Text>
          </Text>
        </TouchableOpacity>

        <Btn variant="primary" size="lg" full icon={loading ? undefined : '✓'} onPress={handleRegister} loading={loading} disabled={loading}>
          {loading ? 'Inscription...' : 'CRÉER MON COMPTE'}
        </Btn>

        <Text style={s.loginLink}>
          Déjà un compte ?{' '}
          <Text style={{ color: C.primary, fontFamily: FONT.extraBold }} onPress={() => navigation.navigate('Login')}>
            Se connecter
          </Text>
        </Text>
      </ScrollView>

      {/* Modals */}
      <SelectModal visible={showGov} title="Gouvernorat" items={GOVERNORATES} onSelect={item => { setGov(item); setDel(null); }} onClose={() => setShowGov(false)} />
      <SelectModal visible={showDel} title="Délégation" items={delegations} onSelect={setDel} onClose={() => setShowDel(false)} />
      <SelectModal visible={showProf} title="Profession" items={PROFESSIONS.map(p => ({ id: p, name: p }))} onSelect={setProfession} onClose={() => setShowProf(false)} />
    </SafeAreaView>
  );
}

const sm = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet:   { backgroundColor: C.white, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, position: 'absolute', bottom: 0, left: 0, right: 0 },
  title:   { fontSize: 16, fontFamily: FONT.black, color: C.secondary, marginBottom: 12 },
  search:  { backgroundColor: C.bg, borderWidth: 1.5, borderColor: C.border, borderRadius: 11, paddingHorizontal: 14, paddingVertical: 9, marginBottom: 8, fontSize: 13, fontFamily: FONT.regular, color: C.text },
  item:    { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  itemText:{ fontSize: 14, fontFamily: FONT.regular, color: C.text },
});

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: { borderBottomLeftRadius: 32, borderBottomRightRadius: 32, paddingTop: 40, paddingHorizontal: 24, paddingBottom: 28, overflow: 'hidden' },
  blob:   { position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(5,196,220,0.08)' },
  backBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(255,255,255,0.12)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  backIcon: { fontSize: 22, color: '#fff', lineHeight: 26 },
  title:    { fontSize: 24, fontFamily: FONT.black, color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 13, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },
  tabBar:   { backgroundColor: C.white, paddingHorizontal: 16, paddingTop: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  tabSwitch:{ flexDirection: 'row', backgroundColor: C.bgMuted, borderRadius: 12, padding: 3, gap: 3, marginBottom: 0 },
  tabBtn:   { flex: 1, borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  tabBtnActive: { backgroundColor: C.primary },
  tabText:      { fontSize: 12, fontFamily: FONT.extraBold, color: C.muted },
  tabTextActive:{ color: '#fff' },
  form: { padding: 18, paddingBottom: 30 },
  row2: { flexDirection: 'row', marginBottom: 0 },
  fieldBlock: { marginBottom: 16 },
  fieldLabel: { fontSize: 11, fontFamily: FONT.bold, color: C.textMed, marginBottom: 5, textTransform: 'uppercase' },
  genderBtn:      { flex: 1, paddingVertical: 11, borderRadius: 11, borderWidth: 1.5, borderColor: C.border, alignItems: 'center', marginHorizontal: 4, backgroundColor: C.white },
  genderBtnActive:{ backgroundColor: C.primary, borderColor: C.primary },
  genderText:     { fontSize: 13, fontFamily: FONT.bold, color: C.textMed },
  genderTextActive:{ color: '#fff' },
  selectBtn:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 15, paddingVertical: 12 },
  selectValue: { fontSize: 13, fontFamily: FONT.regular, color: C.text },
  selectPlaceholder: { fontSize: 13, fontFamily: FONT.regular, color: C.muted },
  checkRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, backgroundColor: C.bgMuted, borderRadius: 12, padding: 12, marginBottom: 20 },
  checkbox: { width: 18, height: 18, borderRadius: 5, borderWidth: 1.5, borderColor: C.border, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center', marginTop: 1, flexShrink: 0 },
  checkboxChecked: { backgroundColor: C.primary, borderColor: C.primary },
  checkText: { flex: 1, fontSize: 12, fontFamily: FONT.regular, color: C.textMed, lineHeight: 18 },
  loginLink: { textAlign: 'center', fontSize: 12, fontFamily: FONT.regular, color: C.muted, marginTop: 14 },
});
