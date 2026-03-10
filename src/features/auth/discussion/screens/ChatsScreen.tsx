import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, FlatList, TextInput,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import { useTranslation } from "react-i18next";
import { Avatar } from "../../../../ui/components/Card";
import { C, FONT } from "../../../../theme/colors";

export type Chat = {
  id: number; name: string; role: string; last: string;
  time: string; unread: number; online: boolean; colors: string[];
};

const MOCK_CHATS: Chat[] = [
  { id: 1, name: "Dr. Sonia Mâali",  role: "Infirmière",       last: "Je confirme votre RDV à 14h30", time: "14:12", unread: 2, online: true,  colors: ["#05C4DC","#0497a8"] },
  { id: 2, name: "Karim Belhadj",     role: "Kinésithérapeute", last: "Merci pour votre retour !",    time: "Hier",  unread: 0, online: false, colors: ["#001551","#002177"] },
  { id: 3, name: "Dr. Fatma Riahi",   role: "Sage-femme",       last: "RDV confirmé pour demain",     time: "Lun",   unread: 1, online: true,  colors: ["#ff6584","#ff8fa3"] },
  { id: 4, name: "Support CareUp",    role: "Service client",   last: "Votre réclamation est traitée",time: "Dim",   unread: 0, online: true,  colors: ["#6c63ff","#8b85ff"] },
];

export default function ChatsScreen({ navigation }: any) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  const totalUnread = MOCK_CHATS.reduce((sum, c) => sum + c.unread, 0);
  const filtered    = query.trim()
    ? MOCK_CHATS.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : MOCK_CHATS;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />

      {/* ── Header ── */}
      <View style={s.header}>
        <View style={s.titleRow}>
          <Text style={s.title}>{t("messages.title", "Messages")}</Text>
          {totalUnread > 0 && (
            <View style={s.totalBadge}>
              <Text style={s.totalBadgeText}>{totalUnread}</Text>
            </View>
          )}
        </View>
        {/* Recherche */}
        <View style={s.searchRow}>
          <Text style={s.searchIcon}>🔍</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Rechercher une conversation..."
            placeholderTextColor={C.muted}
            style={s.searchInput}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Text style={s.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── Liste conversations ── */}
      <FlatList
        data={filtered}
        keyExtractor={(c) => String(c.id)}
        renderItem={({ item: c }) => (
          <TouchableOpacity
            style={s.chatRow}
            onPress={() => navigation.navigate("Conversation", { chat: c })}
            activeOpacity={0.75}
          >
            <Avatar name={c.name} size={48} colors={c.colors} online={c.online} />
            <View style={s.chatInfo}>
              <View style={s.chatInfoTop}>
                <Text style={[s.chatName, c.unread > 0 && s.chatNameBold]}>{c.name}</Text>
                <Text style={s.chatTime}>{c.time}</Text>
              </View>
              <View style={s.chatInfoBottom}>
                <Text style={s.chatLast} numberOfLines={1}>{c.last}</Text>
                {c.unread > 0 && (
                  <View style={s.unreadBadge}>
                    <Text style={s.unreadText}>{c.unread}</Text>
                  </View>
                )}
              </View>
              <Text style={s.chatRole}>{c.role}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 90 }}
        ItemSeparatorComponent={() => <View style={s.separator} />}
        ListEmptyComponent={
          <View style={s.emptyBox}>
            <Text style={{ fontSize: 42, marginBottom: 10 }}>💬</Text>
            <Text style={s.emptyText}>Aucune conversation trouvée</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  header: {
    backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border,
    paddingHorizontal: 18, paddingTop: 18, paddingBottom: 10,
  },
  titleRow:      { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  title:         { fontFamily: FONT.black, fontSize: 22, color: C.text },
  totalBadge:    { backgroundColor: C.error, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 3 },
  totalBadgeText:{ fontFamily: FONT.black, fontSize: 12, color: "#fff" },

  searchRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: C.bg, borderWidth: 1, borderColor: C.border,
    borderRadius: 12, paddingHorizontal: 12, height: 42, marginBottom: 6,
  },
  searchIcon:  { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontFamily: FONT.regular, fontSize: 13, color: C.text },
  clearIcon:   { fontSize: 12, color: C.muted, padding: 4 },

  chatRow:    { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 14, backgroundColor: C.white },
  separator:  { height: 1, backgroundColor: C.border, marginLeft: 78 },
  chatInfo:   { flex: 1, minWidth: 0 },
  chatInfoTop:   { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 3 },
  chatInfoBottom:{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  chatName:      { fontFamily: FONT.bold, fontSize: 14, color: C.text },
  chatNameBold:  { fontFamily: FONT.black },
  chatTime:      { fontFamily: FONT.regular, fontSize: 11, color: C.muted },
  chatLast:      { fontFamily: FONT.regular, fontSize: 12, color: C.muted, flex: 1, marginRight: 8 },
  chatRole:      { fontFamily: FONT.regular, fontSize: 11, color: C.muted + "88", marginTop: 2 },
  unreadBadge:   { backgroundColor: C.primary, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  unreadText:    { fontFamily: FONT.black, fontSize: 11, color: "#fff" },

  emptyBox:  { alignItems: "center", paddingTop: 60 },
  emptyText: { fontFamily: FONT.regular, fontSize: 14, color: C.muted },
});
