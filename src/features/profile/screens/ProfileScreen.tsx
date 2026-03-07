import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, SafeAreaView, StatusBar, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { C, FONT } from '../../../theme/colors';
import Btn from '../../../ui/components/Btn';
import { Badge, Card } from '../../../ui/components/Card';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { logout } from '../../auth/authSlice';
import { clearAuth } from '../../../storage/secureStorage';

type Props = { navigation: any };

const EVALS = [
  { pro: 'Dr. Sonia Mâali', role: 'Infirmière',  date: '12 Jan', stars: 5, comment: 'Très professionnelle et attentionnée !' },
  { pro: 'Karim Belhadj',   role: 'Kiné',        date: '05 Jan', stars: 4, comment: 'Bon suivi, ponctuel.' },
];

const HISTORY = [
  { date: '15 Jan', service: 'Kinésithérapie',   pro: 'Karim B.'     },
  { date: '08 Jan', service: 'Soins infirmiers', pro: 'Dr. Sonia M.' },
  { date: '22 Déc', service: 'Aide-soignant',    pro: 'Mohamed A.'   },
];

const CLAIMS = [
  { title: 'Retard professionnel', status: 'En attente', date: '10 Jan', desc: 'Le professionnel avait 45 min de retard.' },
  { title: 'Qualité des soins',    status: 'Résolu',     date: '02 Jan', desc: 'Problème résolu après intervention.' },
];

const TABS = [
  { id: 'info',    label: '👤 Infos'   },
  { id: 'eval',    label: '⭐ Éval.'   },
  { id: 'claims',  label: '📩 Récla.'  },
  { id: 'history', label: '📋 Histo.'  },
];

export default function ProfileScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const user = useAppSelector(s => s.auth.user);

  const [tab, setTab] = useState('info');
  const [name,  setName]  = useState(user?.name  || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const handleLogout = async () => {
    await clearAuth();
    dispatch(logout());
  };

  const initials = name.split(' ').map((w: string) => w[0] || '').join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      <LinearGradient colors={C.gradNavy} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={s.header}>
        <View style={s.blob} />
        <View style={s.profileRow}>
          <View>
            <LinearGradient colors={['rgba(5,196,220,0.2)', 'rgba(5,196,220,0.35)']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.avatarBox}>
              <Text style={s.avatarText}>{initials}</Text>
            </LinearGradient>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.userName}>{name || 'Mon Profil'}</Text>
            <Text style={s.userRole}>{user?.role === 'professional' ? 'Professionnel · ' : 'Patient · '}{user?.governorate || ''}</Text>
            <View style={s.statsRow}>
              {['3 demandes', '2 éval.'].map(b => (
                <View key={b} style={s.miniChip}><Text style={s.miniChipText}>{b}</Text></View>
              ))}
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={s.tabBar}>
        {TABS.map(t => (
          <TouchableOpacity key={t.id} style={[s.tabBtn, tab === t.id && s.tabBtnActive]} onPress={() => setTab(t.id)}>
            <Text style={[s.tabText, tab === t.id && s.tabTextActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.body}>

        {/* Infos */}
        {tab === 'info' && (
          <>
            {[{ label: 'Nom complet', value: name, set: setName, icon: '👤' },
              { label: 'Email',       value: email, set: setEmail, icon: '✉️' },
              { label: 'Téléphone',   value: phone, set: setPhone, icon: '📱' },
            ].map(f => (
              <View key={f.label} style={s.fieldWrapper}>
                <Text style={s.fieldLabel}>{f.label}</Text>
                <View style={s.fieldRow}>
                  <Text style={s.fieldIcon}>{f.icon}</Text>
                  <TextInput value={f.value} onChangeText={f.set} style={s.fieldInput} />
                </View>
              </View>
            ))}
            <Btn variant="primary" size="lg" full icon="💾" onPress={() => Alert.alert('Succès', 'Profil mis à jour')}>
              Enregistrer
            </Btn>
            <View style={{ height: 10 }} />
            <Btn variant="danger" size="lg" full icon="🚪" onPress={handleLogout}>
              Se déconnecter
            </Btn>
          </>
        )}

        {/* Évaluations */}
        {tab === 'eval' && EVALS.map((e, i) => (
          <Card key={i} style={{ marginBottom: 10, padding: 14 }}>
            <View style={s.evalHeader}>
              <View>
                <Text style={s.evalPro}>{e.pro}</Text>
                <Text style={s.evalMeta}>{e.role} · {e.date}</Text>
              </View>
              <View style={s.evalPub}><Text style={s.evalPubText}>✓ publié</Text></View>
            </View>
            <Text style={{ fontSize: 16, marginBottom: 5 }}>{'⭐'.repeat(e.stars)}</Text>
            <View style={s.commentBox}><Text style={s.commentText}>« {e.comment} »</Text></View>
          </Card>
        ))}

        {/* Réclamations */}
        {tab === 'claims' && (
          <>
            {CLAIMS.map((c, i) => (
              <Card key={i} style={{ marginBottom: 10 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                  <Text style={s.evalPro}>{c.title}</Text>
                  <View style={[s.evalPub, { backgroundColor: c.status === 'Résolu' ? C.successBg : '#fffbeb' }]}>
                    <Text style={[s.evalPubText, { color: c.status === 'Résolu' ? C.success : C.warning }]}>{c.status}</Text>
                  </View>
                </View>
                <Text style={s.evalMeta}>📅 {c.date}</Text>
                <Text style={[s.commentText, { fontStyle: 'normal', marginTop: 6 }]}>{c.desc}</Text>
              </Card>
            ))}
            <Btn variant="outline" size="md" full onPress={() => Alert.alert('Bientôt', 'Fonctionnalité disponible prochainement')}>
              ➕ Nouvelle réclamation
            </Btn>
          </>
        )}

        {/* Historique */}
        {tab === 'history' && HISTORY.map((h, i) => (
          <View key={i} style={s.histRow}>
            <View style={s.histDate}><Text style={s.histDateText}>{h.date}</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={s.histService}>{h.service}</Text>
              <Text style={s.histPro}>👤 {h.pro}</Text>
            </View>
            <Badge status="Completed" />
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: { paddingTop: 22, paddingHorizontal: 18, paddingBottom: 18, overflow: 'hidden' },
  blob:   { position: 'absolute', top: -30, right: -30, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(5,196,220,0.07)' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  avatarBox:  { width: 62, height: 62, borderRadius: 20, borderWidth: 2, borderColor: 'rgba(5,196,220,0.5)', alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 22, fontFamily: FONT.black, color: '#fff' },
  userName:   { fontSize: 17, fontFamily: FONT.black, color: '#fff' },
  userRole:   { fontSize: 11, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.5)', marginTop: 1 },
  statsRow:   { flexDirection: 'row', gap: 6, marginTop: 7 },
  miniChip:   { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 18, paddingHorizontal: 9, paddingVertical: 2 },
  miniChipText: { fontSize: 10, fontFamily: FONT.bold, color: 'rgba(255,255,255,0.75)' },
  tabBar: { flexDirection: 'row', backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border },
  tabBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderBottomWidth: 3, borderBottomColor: 'transparent' },
  tabBtnActive:   { borderBottomColor: C.primary },
  tabText:        { fontSize: 10, fontFamily: FONT.semiBold, color: C.muted },
  tabTextActive:  { fontFamily: FONT.extraBold, color: C.primary },
  body:           { padding: 14, paddingBottom: 30 },
  fieldWrapper:   { marginBottom: 14 },
  fieldLabel:     { fontSize: 11, fontFamily: FONT.bold, color: C.textMed, marginBottom: 5, textTransform: 'uppercase' },
  fieldRow:       { position: 'relative', justifyContent: 'center' },
  fieldIcon:      { position: 'absolute', left: 12, zIndex: 1, fontSize: 16 },
  fieldInput:     { backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 11, paddingVertical: 11, paddingLeft: 40, paddingRight: 14, fontSize: 13, fontFamily: FONT.regular, color: C.text },
  evalHeader:     { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 7 },
  evalPro:        { fontSize: 13, fontFamily: FONT.extraBold, color: C.text },
  evalMeta:       { fontSize: 10, fontFamily: FONT.regular, color: C.muted },
  evalPub:        { backgroundColor: C.successBg, borderRadius: 18, paddingHorizontal: 9, paddingVertical: 2 },
  evalPubText:    { fontSize: 10, fontFamily: FONT.bold, color: C.success },
  commentBox:     { backgroundColor: C.bg, borderRadius: 9, padding: 9 },
  commentText:    { fontSize: 12, fontFamily: FONT.regular, color: C.textMed, fontStyle: 'italic' },
  histRow:        { flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 13, padding: 12, marginBottom: 8, gap: 10, borderWidth: 1, borderColor: C.border, ...C.shadowCard },
  histDate:       { backgroundColor: C.bgMuted, borderRadius: 9, paddingHorizontal: 9, paddingVertical: 7 },
  histDateText:   { fontSize: 10, fontFamily: FONT.extraBold, color: C.primary },
  histService:    { fontSize: 12, fontFamily: FONT.extraBold, color: C.text },
  histPro:        { fontSize: 10, fontFamily: FONT.regular, color: C.muted },
});
