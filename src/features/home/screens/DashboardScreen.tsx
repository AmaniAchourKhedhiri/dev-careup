import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Card } from '../../../ui/components/Card';
import { C, FONT } from '../../../theme/colors';
import { useAppSelector } from '../../../app/hooks';

type Props = { navigation: any };

const STATS = [
  { emoji: '🔄', count: '3',  label: 'En cours',   bg: 'rgba(5,196,220,0.25)'  },
  { emoji: '✅', count: '8',  label: 'Approuvées', bg: 'rgba(40,167,69,0.2)'   },
  { emoji: '🏁', count: '45', label: 'Terminées',  bg: 'rgba(255,255,255,0.1)' },
];

const APPOINTMENTS = [
  { time: '14:30', title: 'Pansement post-op',  pro: 'Dr. Sonia M.', place: 'Ariana',   color: C.primary   },
  { time: '16:00', title: 'Rééducation épaule', pro: 'Karim B.',     place: 'La Marsa', color: C.secondary },
];

const NOTIFICATIONS = [
  { emoji: '✅', text: 'Demande #124 approuvée',  ago: '5 min',  color: C.success },
  { emoji: '💬', text: 'Message de Dr. Sonia',    ago: '22 min', color: C.primary },
  { emoji: '⏰', text: 'RDV demain à 14h30',      ago: '1h',     color: C.warning },
];

export default function DashboardScreen({ navigation }: Props) {
  const user = useAppSelector(s => s.auth.user);
  const name = user?.name || 'Utilisateur';

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <LinearGradient colors={C.gradNavy} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={s.header}>
          <View style={s.blob} />
          <View style={s.topRow}>
            <View>
              <Text style={s.greeting}>Bonjour 👋</Text>
              <Text style={s.name}>{name}</Text>
              <View style={s.statusRow}>
                <View style={s.greenDot} />
                <Text style={s.statusText}>{user?.role === 'professional' ? 'Professionnel' : 'Patient'}</Text>
              </View>
            </View>
            <TouchableOpacity style={s.bellBtn}>
              <Text style={{ fontSize: 20 }}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={s.statsRow}>
            {STATS.map(st => (
              <View key={st.label} style={[s.statCard, { backgroundColor: st.bg }]}>
                <Text style={{ fontSize: 18 }}>{st.emoji}</Text>
                <Text style={s.statCount}>{st.count}</Text>
                <Text style={s.statLabel}>{st.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={s.body}>
          {/* Actions rapides */}
          <Card style={{ marginBottom: 14 }}>
            <Text style={s.cardTitle}>⚡ Actions rapides</Text>
            <View style={s.actionsRow}>
              <TouchableOpacity
                style={s.actionBtn}
                onPress={() => navigation.getParent()?.navigate('ServicesTab')}
              >
                <LinearGradient colors={C.gradPrimary} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={s.actionGrad}>
                  <Text style={{ fontSize: 20 }}>➕</Text>
                  <Text style={s.actionText}>Nouvelle demande</Text>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.actionBtn, { marginLeft: 10 }]}
                onPress={() => navigation.getParent()?.navigate('DemandesTab')}
              >
                <View style={[s.actionGrad, { backgroundColor: C.bgMuted, borderWidth: 1.5, borderColor: C.border }]}>
                  <Text style={{ fontSize: 20 }}>📋</Text>
                  <Text style={[s.actionText, { color: C.secondary }]}>Mes demandes</Text>
                </View>
              </TouchableOpacity>
            </View>
          </Card>

          {/* Prochains RDV */}
          <Card style={{ marginBottom: 14 }}>
            <Text style={s.cardTitle}>📅 Prochains rendez-vous</Text>
            {APPOINTMENTS.map((a, i) => (
              <View key={i} style={[s.apptRow, { borderLeftColor: a.color }]}>
                <View style={[s.apptTime, { backgroundColor: a.color + '20' }]}>
                  <Text style={[s.apptTimeText, { color: a.color }]}>{a.time}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={s.apptTitle}>{a.title}</Text>
                  <Text style={s.apptMeta}>👨‍⚕️ {a.pro} · 📍 {a.place}</Text>
                </View>
              </View>
            ))}
          </Card>

          {/* Notifications */}
          <Card>
            <Text style={s.cardTitle}>🔔 Notifications récentes</Text>
            {NOTIFICATIONS.map((n, i) => (
              <View key={i} style={s.notifRow}>
                <View style={[s.notifDot, { backgroundColor: n.color }]} />
                <View style={{ flex: 1 }}>
                  <Text style={s.notifText}>{n.text}</Text>
                </View>
                <Text style={s.notifTime}>{n.ago}</Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:   { flex: 1, backgroundColor: C.bg },
  header: { paddingTop: 22, paddingHorizontal: 18, paddingBottom: 22, overflow: 'hidden' },
  blob:   { position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(5,196,220,0.07)' },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 },
  greeting: { fontSize: 12, fontFamily: FONT.regular, color: 'rgba(255,255,255,0.55)' },
  name:     { fontSize: 18, fontFamily: FONT.black,   color: '#fff', marginTop: 2 },
  statusRow:{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 4 },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.success },
  statusText: { fontSize: 10, fontFamily: FONT.semiBold, color: 'rgba(255,255,255,0.5)' },
  bellBtn:  { width: 40, height: 40, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statCard: { flex: 1, borderRadius: 14, padding: 10, alignItems: 'center', gap: 4 },
  statCount:{ fontSize: 18, fontFamily: FONT.black, color: '#fff' },
  statLabel:{ fontSize: 9, fontFamily: FONT.semiBold, color: 'rgba(255,255,255,0.6)' },
  body:     { padding: 14, paddingBottom: 20 },
  cardTitle:{ fontSize: 13, fontFamily: FONT.extraBold, color: C.secondary, marginBottom: 12 },
  actionsRow: { flexDirection: 'row' },
  actionBtn:  { flex: 1 },
  actionGrad: { borderRadius: 14, paddingVertical: 14, alignItems: 'center', gap: 6 },
  actionText: { fontSize: 12, fontFamily: FONT.extraBold, color: '#fff' },
  apptRow:    { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderLeftWidth: 3, paddingLeft: 10, marginBottom: 6, borderRadius: 4 },
  apptTime:   { paddingHorizontal: 8, paddingVertical: 6, borderRadius: 8 },
  apptTimeText: { fontSize: 13, fontFamily: FONT.black },
  apptTitle:  { fontSize: 12, fontFamily: FONT.extraBold, color: C.secondary },
  apptMeta:   { fontSize: 10, fontFamily: FONT.regular, color: C.muted, marginTop: 2 },
  notifRow:   { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: C.border },
  notifDot:   { width: 8, height: 8, borderRadius: 4 },
  notifText:  { fontSize: 12, fontFamily: FONT.regular, color: C.text },
  notifTime:  { fontSize: 10, fontFamily: FONT.regular, color: C.muted },
});
