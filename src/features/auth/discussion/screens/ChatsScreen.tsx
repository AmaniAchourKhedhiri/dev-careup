import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  TextInput, StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Avatar } from '../../../../ui/components/Card';
import { C, FONT } from '../../../../theme/colors';

export type Chat = {
  id: number; name: string; role: string;
  last: string; time: string; unread: number; online: boolean;
  colors: string[];
};

const CHATS: Chat[] = [
  { id: 1, name: 'Dr. Sonia Mâali', role: 'Infirmière',       last: 'Je confirme votre RDV à 14h30', time: '14:12', unread: 2, online: true,  colors: C.gradPrimary },
  { id: 2, name: 'Karim Belhadj',   role: 'Kinésithérapeute', last: 'Merci pour votre retour !',     time: 'Hier',  unread: 0, online: false, colors: C.gradNavy   },
  { id: 3, name: 'Dr. Fatma Riahi', role: 'Sage-femme',       last: 'RDV confirmé pour demain',      time: 'Lun',   unread: 1, online: true,  colors: ['#ff6584','#ff8fa3'] },
  { id: 4, name: 'Support CareUp',  role: 'Service client',   last: 'Votre réclamation est traitée', time: 'Dim',   unread: 0, online: true,  colors: ['#6c63ff','#8b85ff'] },
];

export default function ChatsScreen({ navigation }: any) {
  const [search, setSearch] = useState('');
  const totalUnread = CHATS.reduce((acc, c) => acc + c.unread, 0);

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />

      <View style={s.listHeader}>
        <View style={s.listTitleRow}>
          <Text style={s.listTitle}>Discussions</Text>
          {totalUnread > 0 && (
            <View style={s.unreadBadge}><Text style={s.unreadText}>{totalUnread}</Text></View>
          )}
        </View>
        <View style={s.searchBox}>
          <TextInput
            value={search} onChangeText={setSearch}
            placeholder="🔍 Rechercher un professionnel..."
            placeholderTextColor={C.muted} style={s.searchInput}
          />
        </View>
      </View>

      <FlatList
        data={CHATS.filter(c =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.role.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={c => String(c.id)}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: C.border }} />}
        contentContainerStyle={{ paddingBottom: 10 }}
        renderItem={({ item: c }) => (
          <TouchableOpacity
            style={s.chatRow}
            onPress={() => navigation.navigate('Conversation', { id: c.id, name: c.name, chat: c })}
            activeOpacity={0.7}
          >
            <Avatar name={c.name} size={46} colors={c.colors} online={c.online} />
            <View style={s.chatInfo}>
              <View style={s.chatTopRow}>
                <Text style={s.chatName}>{c.name}</Text>
                <Text style={s.chatTime}>{c.time}</Text>
              </View>
              <Text style={s.chatRole}>{c.role}</Text>
              <View style={s.chatBottomRow}>
                <Text style={s.chatLast} numberOfLines={1}>{c.last}</Text>
                {c.unread > 0 && (
                  <View style={s.chatBadge}><Text style={s.chatBadgeText}>{c.unread}</Text></View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  listHeader: { backgroundColor: C.white, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: C.border },
  listTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  listTitle:    { fontSize: 20, fontFamily: FONT.black, color: C.text },
  unreadBadge:  { backgroundColor: C.error, borderRadius: 9, paddingHorizontal: 8, paddingVertical: 2 },
  unreadText:   { fontSize: 11, fontFamily: FONT.extraBold, color: '#fff' },
  searchBox:    { backgroundColor: C.bg, borderWidth: 1, borderColor: C.border, borderRadius: 11, paddingHorizontal: 13 },
  searchInput:  { fontSize: 13, fontFamily: FONT.regular, color: C.text, paddingVertical: 9 },
  chatRow:      { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, backgroundColor: C.white },
  chatInfo:     { flex: 1, minWidth: 0 },
  chatTopRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 1 },
  chatName:     { fontSize: 13, fontFamily: FONT.extraBold, color: C.text },
  chatTime:     { fontSize: 10, fontFamily: FONT.regular, color: C.muted },
  chatRole:     { fontSize: 10, fontFamily: FONT.semiBold, color: C.primary, marginBottom: 3 },
  chatBottomRow:{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chatLast:     { fontSize: 11, fontFamily: FONT.regular, color: C.muted, flex: 1 },
  chatBadge:    { backgroundColor: C.primary, borderRadius: 9, paddingHorizontal: 6, paddingVertical: 1, marginLeft: 8 },
  chatBadgeText:{ fontSize: 10, fontFamily: FONT.extraBold, color: '#fff' },
});
