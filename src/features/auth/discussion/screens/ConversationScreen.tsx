import React, { useState, useRef } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Avatar } from '../../../../ui/components/Card';
import { C, FONT } from '../../../../theme/colors';

type Msg = { id: number; sent: boolean; text: string; time: string };

const INIT_MSGS: Msg[] = [
  { id: 1, sent: false, text: "Bonjour, je confirme votre rendez-vous à 14h30.", time: '13:45' },
  { id: 2, sent: true,  text: 'Merci ! Dois-je préparer quelque chose ?',         time: '13:48' },
  { id: 3, sent: false, text: "Non, j'apporterai tout. À tout à l'heure !",       time: '13:52' },
];

export function ConversationScreen({ navigation, route }: any) {
  const chat = route.params?.chat || { name: route.params?.name || 'Professionnel', role: 'Professionnel', online: true, colors: C.gradPrimary };
  const [msgs, setMsgs] = useState<Msg[]>(INIT_MSGS);
  const [input, setInput] = useState('');
  const listRef = useRef<ScrollView>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setMsgs(prev => [...prev, { id: prev.length + 1, sent: true, text: input.trim(), time: t }]);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />

      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>‹</Text>
        </TouchableOpacity>
        <Avatar name={chat.name} size={40} colors={chat.colors} online={chat.online} />
        <View style={{ flex: 1 }}>
          <Text style={s.convName}>{chat.name}</Text>
          <Text style={[s.convStatus, { color: chat.online ? C.success : C.muted }]}>
            {chat.online ? '● En ligne' : '● Hors ligne'}
          </Text>
        </View>
        <TouchableOpacity style={s.actionBtn}><Text style={{ fontSize: 18 }}>📞</Text></TouchableOpacity>
        <TouchableOpacity style={s.actionBtn}><Text style={{ fontSize: 18 }}>📹</Text></TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={listRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.msgsList}
        onContentSizeChange={() => listRef.current?.scrollToEnd()}
      >
        <View style={s.dayBadge}><Text style={s.dayText}>Aujourd'hui</Text></View>
        {msgs.map(m => (
          <View key={m.id} style={[s.msgRow, m.sent ? s.msgRowRight : s.msgRowLeft]}>
            {!m.sent && <Avatar name={chat.name} size={26} colors={chat.colors} />}
            <View style={[s.bubble, m.sent ? s.bubbleSent : s.bubbleRecv]}>
              <Text style={[s.bubbleText, m.sent && { color: '#fff' }]}>{m.text}</Text>
              <Text style={[s.bubbleTime, m.sent && { color: 'rgba(255,255,255,0.55)' }]}>
                {m.time}{m.sent ? ' ✓✓' : ''}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={s.inputRow}>
        <TouchableOpacity style={s.attachBtn}><Text style={{ fontSize: 18 }}>📎</Text></TouchableOpacity>
        <TextInput
          value={input} onChangeText={setInput}
          onSubmitEditing={handleSend}
          placeholder="Écrire un message..."
          placeholderTextColor={C.muted}
          style={s.msgInput}
        />
        <TouchableOpacity style={s.sendBtn} onPress={handleSend}>
          <Text style={{ color: '#fff', fontSize: 20, fontWeight: '800' }}>›</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default ConversationScreen;

const s = StyleSheet.create({
  safe:    { flex: 1, backgroundColor: C.bg },
  header:  { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border },
  backBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: C.bgMuted, alignItems: 'center', justifyContent: 'center' },
  backIcon:{ fontSize: 22, color: C.text, lineHeight: 26 },
  convName:  { fontSize: 13, fontFamily: FONT.extraBold, color: C.text },
  convStatus:{ fontSize: 10, fontFamily: FONT.regular },
  actionBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: C.bgMuted, alignItems: 'center', justifyContent: 'center' },
  msgsList:  { padding: 14, paddingBottom: 10 },
  dayBadge:  { alignSelf: 'center', backgroundColor: C.bgMuted, borderRadius: 18, paddingHorizontal: 12, paddingVertical: 3, marginBottom: 12 },
  dayText:   { fontSize: 10, fontFamily: FONT.regular, color: C.muted },
  msgRow:    { flexDirection: 'row', marginBottom: 8, gap: 7, alignItems: 'flex-end' },
  msgRowRight: { justifyContent: 'flex-end' },
  msgRowLeft:  { justifyContent: 'flex-start' },
  bubble:      { maxWidth: '72%', borderRadius: 16, padding: 10, paddingHorizontal: 13 },
  bubbleSent:  { backgroundColor: C.primary, borderBottomRightRadius: 4 },
  bubbleRecv:  { backgroundColor: C.white, borderWidth: 1, borderColor: C.border, borderBottomLeftRadius: 4 },
  bubbleText:  { fontSize: 12, fontFamily: FONT.regular, color: C.text, lineHeight: 18 },
  bubbleTime:  { fontSize: 9, fontFamily: FONT.regular, color: C.muted, marginTop: 4, textAlign: 'right' },
  inputRow:    { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.border },
  attachBtn:   { width: 36, height: 36, borderRadius: 11, backgroundColor: C.bgMuted, alignItems: 'center', justifyContent: 'center' },
  msgInput:    { flex: 1, backgroundColor: C.bg, borderWidth: 1.5, borderColor: C.border, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 9, fontSize: 12, fontFamily: FONT.regular, color: C.text },
  sendBtn:     { width: 38, height: 38, borderRadius: 19, backgroundColor: C.primary, alignItems: 'center', justifyContent: 'center' },
});
