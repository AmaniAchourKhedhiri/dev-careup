import React, { useRef, useState } from "react";
import {
  View, Text, TouchableOpacity, FlatList, TextInput,
  StyleSheet, SafeAreaView, StatusBar, KeyboardAvoidingView, Platform,
} from "react-native";
import { Avatar } from "../../../../ui/components/Card";
import { C, FONT } from "../../../../theme/colors";

type Message = { id: number; sent: boolean; text: string; time: string };

const INIT_MSGS: Message[] = [
  { id: 1, sent: false, text: "Bonjour, je confirme votre rendez-vous pour aujourd'hui à 14h30.", time: "13:45" },
  { id: 2, sent: true,  text: "Merci ! Dois-je préparer quoi que ce soit avant votre arrivée ?",   time: "13:48" },
  { id: 3, sent: false, text: "Non, j'apporterai tout le matériel nécessaire. Assurez-vous juste que l'accès soit facilité. À tout à l'heure !", time: "13:52" },
];

export default function ConversationScreen({ route, navigation }: any) {
  const chat = route.params?.chat ?? { name: "Dr. Sonia Mâali", role: "Infirmière", online: true, colors: ["#05C4DC","#0497a8"] };
  const [msgs, setMsgs] = useState<Message[]>(INIT_MSGS);
  const [draft, setDraft] = useState("");
  const listRef = useRef<FlatList>(null);

  const sendMsg = () => {
    if (!draft.trim()) return;
    const now = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    setMsgs((p) => [...p, { id: p.length + 1, sent: true, text: draft.trim(), time: now }]);
    setDraft("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />

      {/* ── Top bar ── */}
      <View style={s.topBar}>
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Text style={s.backIcon}>‹</Text>
        </TouchableOpacity>
        <Avatar name={chat.name} size={42} colors={chat.colors} online={chat.online} />
        <View style={s.topInfo}>
          <Text style={s.topName}>{chat.name}</Text>
          <Text style={[s.topStatus, { color: chat.online ? C.success : C.muted }]}>
            {chat.online ? "● En ligne" : "● Hors ligne"}{"  ·  "}{chat.role}
          </Text>
        </View>
        <View style={s.topActions}>
          {["📞","📹"].map((ic) => (
            <TouchableOpacity key={ic} style={s.actionBtn}>
              <Text style={{ fontSize: 16 }}>{ic}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* ── Messages ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={listRef}
          data={msgs}
          keyExtractor={(m) => String(m.id)}
          contentContainerStyle={s.msgList}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          ListHeaderComponent={
            <View style={s.dateSeparator}>
              <Text style={s.dateSeparatorText}>Aujourd'hui</Text>
            </View>
          }
          renderItem={({ item: m }) => (
            <View style={[s.msgRow, m.sent ? s.msgRowSent : s.msgRowRecv]}>
              {!m.sent && (
                <Avatar name={chat.name} size={28} colors={chat.colors} />
              )}
              <View style={[s.bubble, m.sent ? s.bubbleSent : s.bubbleRecv]}>
                <Text style={[s.bubbleText, m.sent ? s.bubbleTextSent : s.bubbleTextRecv]}>
                  {m.text}
                </Text>
                <Text style={[s.bubbleTime, m.sent ? s.bubbleTimeSent : s.bubbleTimeRecv]}>
                  {m.time}{m.sent ? "  ✓✓" : ""}
                </Text>
              </View>
            </View>
          )}
        />

        {/* ── Input ── */}
        <View style={s.inputBar}>
          <TouchableOpacity style={s.inputActionBtn}>
            <Text style={{ fontSize: 17 }}>📎</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.inputActionBtn}>
            <Text style={{ fontSize: 17 }}>😊</Text>
          </TouchableOpacity>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={sendMsg}
            placeholder="Écrire un message..."
            placeholderTextColor={C.muted}
            style={s.textInput}
            returnKeyType="send"
            multiline
          />
          <TouchableOpacity style={s.sendBtn} onPress={sendMsg} activeOpacity={0.85}>
            <Text style={{ fontSize: 18, color: "#fff" }}>›</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  topBar: {
    flexDirection: "row", alignItems: "center", gap: 12,
    backgroundColor: C.white, paddingHorizontal: 16, paddingVertical: 12,
    borderBottomWidth: 1, borderBottomColor: C.border,
  },
  backBtn:    { width: 36, height: 36, borderRadius: 12, backgroundColor: C.bgMuted, alignItems: "center", justifyContent: "center" },
  backIcon:   { fontSize: 20, color: C.text, lineHeight: 24 },
  topInfo:    { flex: 1 },
  topName:    { fontFamily: FONT.black, fontSize: 14, color: C.text },
  topStatus:  { fontFamily: FONT.regular, fontSize: 11, marginTop: 1 },
  topActions: { flexDirection: "row", gap: 8 },
  actionBtn:  { width: 36, height: 36, borderRadius: 12, backgroundColor: C.bgMuted, alignItems: "center", justifyContent: "center" },

  msgList:   { padding: 16, paddingBottom: 12 },
  dateSeparator: { alignItems: "center", marginBottom: 14 },
  dateSeparatorText: {
    backgroundColor: C.bgMuted, borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 4,
    fontFamily: FONT.regular, fontSize: 11, color: C.muted,
  },

  msgRow:     { flexDirection: "row", marginBottom: 8, gap: 8, alignItems: "flex-end" },
  msgRowSent: { justifyContent: "flex-end" },
  msgRowRecv: { justifyContent: "flex-start" },

  bubble:      { maxWidth: "72%", borderRadius: 18, padding: 12 },
  bubbleSent:  { backgroundColor: C.primary, borderBottomRightRadius: 4, shadowColor: C.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.18, shadowRadius: 8, elevation: 3 },
  bubbleRecv:  { backgroundColor: C.white, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: C.border, shadowColor: "#001551", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },

  bubbleText:     { fontFamily: FONT.regular, fontSize: 13, lineHeight: 20 },
  bubbleTextSent: { color: "#fff" },
  bubbleTextRecv: { color: C.text },
  bubbleTime:     { fontFamily: FONT.regular, fontSize: 10, marginTop: 5, textAlign: "right" },
  bubbleTimeSent: { color: "rgba(255,255,255,0.6)" },
  bubbleTimeRecv: { color: C.muted },

  inputBar: {
    flexDirection: "row", alignItems: "center", gap: 8,
    backgroundColor: C.white, paddingHorizontal: 12, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: C.border,
  },
  inputActionBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: C.bgMuted, alignItems: "center", justifyContent: "center" },
  textInput:      { flex: 1, backgroundColor: C.bg, borderWidth: 1.5, borderColor: C.border, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, fontFamily: FONT.regular, fontSize: 13, color: C.text, maxHeight: 100 },
  sendBtn:        { width: 38, height: 38, borderRadius: 19, backgroundColor: C.primary, alignItems: "center", justifyContent: "center" },
});
