import React, { useEffect, useMemo, useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, Pressable,
  StyleSheet, SafeAreaView, StatusBar, TextInput,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { loadDemandes } from "../demandesSlice";
import type { ServiceNeedRef } from "../demandesApi";
import { Loader } from "../../../ui/components/loader";
import { ErrorState } from "../../../ui/components/ErrorState";
import { Card, Badge, Avatar } from "../../../ui/components/Card";
import { formatDateShort } from "../../../utils/format";
import { C, FONT } from "../../../theme/colors";

type FilterId = "all" | "Pending" | "Approved" | "Completed";

export function MyDemandesScreen({ navigation }: any) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((s) => s.demandes);

  const FILTERS = [
    { id: "all"       as FilterId, label: t("demandes.status.all",       "Toutes")     },
    { id: "Pending"   as FilterId, label: t("demandes.status.pending",   "En attente") },
    { id: "Approved"  as FilterId, label: t("demandes.status.accepted",  "Approuvées") },
    { id: "Completed" as FilterId, label: t("demandes.status.completed", "Terminées")  },
  ];

  const [filter,     setFilter]     = useState<FilterId>("all");
  const [query,      setQuery]      = useState("");
  const [urgentOnly, setUrgentOnly] = useState(false);

  useEffect(() => { dispatch(loadDemandes()); }, [dispatch]);

  const filtered = useMemo(() => {
    let arr = list;
    if (filter !== "all") arr = arr.filter((d) => d.status === filter);
    if (urgentOnly)       arr = arr.filter((d) => d.isUrgent);
    if (query.trim()) {
      const q = query.toLowerCase();
      arr = arr.filter((d) => {
        const name = typeof d.serviceType === "string" ? d.serviceType : d.serviceType?.name ?? "";
        return (
          name.toLowerCase().includes(q) ||
          String(d.address ?? "").toLowerCase().includes(q) ||
          String(d.note ?? "").toLowerCase().includes(q)
        );
      });
    }
    return arr;
  }, [list, filter, query, urgentOnly]);

  if (loading) return <Loader label={t("demandes.loading", "Chargement des demandes...")} />;
  if (error)   return <ErrorState message={t("demandes.error", error)} onRetry={() => dispatch(loadDemandes())} />;

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />

      {/* ── Top bar ── */}
      <View style={s.topBar}>
        <View style={s.titleRow}>
          <Text style={s.title}>{t("demandes.title", "Mes Demandes")}</Text>
          <View style={s.countBadge}>
            <Text style={s.countText}>
              {filtered.length} résultat{filtered.length > 1 ? "s" : ""}
            </Text>
          </View>
        </View>

        {/* Recherche */}
        <View style={s.searchRow}>
          <Text style={s.searchIcon}>🔍</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Rechercher par service, adresse..."
            placeholderTextColor={C.muted}
            style={s.searchInput}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Text style={s.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Filtres */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.filtersScroll}
        >
          {FILTERS.map((f) => (
            <TouchableOpacity
              key={f.id}
              style={[s.filterBtn, filter === f.id && s.filterBtnActive]}
              onPress={() => setFilter(f.id)}
            >
              <Text style={[s.filterText, filter === f.id && s.filterTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          ))}

          {/* Filtre urgent */}
          <TouchableOpacity
            style={[
              s.filterBtn,
              urgentOnly && { backgroundColor: C.error + "15", borderColor: C.error + "44", borderWidth: 1 },
            ]}
            onPress={() => setUrgentOnly(!urgentOnly)}
          >
            <Text style={[s.filterText, urgentOnly && { color: C.error }]}>
              🔴 Urgent
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* ── Liste ── */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={s.body}
      >
        {filtered.length === 0 ? (
          <View style={s.emptyBox}>
            <Text style={s.emptyEmoji}>📭</Text>
            <Text style={s.emptyTitle}>
              {query || filter !== "all" || urgentOnly
                ? t("demandes.emptyFiltered", "Aucune demande trouvée")
                : t("demandes.empty", "Aucune demande")}
            </Text>
            <Text style={s.emptySubtitle}>
              {query || filter !== "all" || urgentOnly
                ? "Modifiez vos filtres ou créez une nouvelle demande"
                : "Créez votre première demande de soins"}
            </Text>
            {(query || filter !== "all" || urgentOnly) && (
              <TouchableOpacity
                style={s.resetBtn}
                onPress={() => { setQuery(""); setFilter("all"); setUrgentOnly(false); }}
              >
                <Text style={s.resetBtnText}>{t("demandes.filters.reset", "Réinitialiser les filtres")}</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          filtered.map((d) => {
            const serviceName =
              typeof d.serviceType === "string"
                ? d.serviceType
                : d.serviceType?.name ?? "Service";

            return (
              <Pressable
                key={d.id}
                onPress={() => navigation.navigate("DemandeDetail", { id: d.id })}
              >
                <Card
                  style={[
                    s.card,
                    d.isUrgent && { borderColor: C.error + "55", borderWidth: 1.5 },
                  ]}
                >
                  {/* Titre + badge statut */}
                  <View style={s.cardTop}>
                    <View style={{ flex: 1 }}>
                      <View style={s.serviceRow}>
                        <Text style={s.serviceTitle}>{serviceName}</Text>
                        {d.isUrgent && (
                          <View style={s.urgentBadge}>
                            <Text style={s.urgentText}>🔴 URGENT</Text>
                          </View>
                        )}
                      </View>
                      <Text style={s.cardMeta}>
                        #{String(d.id).padStart(3, "0")}
                        {d.scheduled_date ? ` · ${formatDateShort(d.scheduled_date)}` : ""}
                      </Text>
                    </View>
                    <Badge status={d.status} />
                  </View>

                  {/* Adresse */}
                  {!!d.address && (
                    <Text style={s.address}>📍 {d.address}</Text>
                  )}

                  {/* Note */}
                  {!!d.note && (
                    <View style={s.noteBox}>
                      <Text style={s.noteText}>« {d.note} »</Text>
                    </View>
                  )}

                  {/* Tags besoins */}
                  {Array.isArray(d.serviceNeeds) && d.serviceNeeds.length > 0 && (
                    <View style={s.needsRow}>
                      {d.serviceNeeds.map((n: ServiceNeedRef) => (
                        <View key={n.id} style={s.needTag}>
                          <Text style={s.needTagText}>{n.name}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Professionnel assigné */}
                  {d.professional?.name && (
                    <View style={s.proRow}>
                      <Avatar name={d.professional.name} size={34} colors={C.gradNavy} />
                      <View style={{ flex: 1 }}>
                        <Text style={s.proName}>{d.professional.name}</Text>
                        {d.professional.rating && (
                          <Text style={s.proRating}>⭐ {d.professional.rating} — Professionnel assigné</Text>
                        )}
                      </View>
                      <TouchableOpacity
                        style={s.contactBtn}
                        onPress={() => navigation.getParent()?.navigate("ChatTab")}
                      >
                        <Text style={s.contactBtnText}>Contact</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </Card>
              </Pressable>
            );
          })
        )}

        {/* Bouton nouvelle demande */}
        <TouchableOpacity
          style={s.newBtn}
          onPress={() => navigation.getParent()?.navigate("ServicesTab")}
          activeOpacity={0.85}
        >
          <Text style={s.newBtnText}>＋  {t("demandes.new", "Nouvelle demande")}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  topBar: { backgroundColor: C.white, borderBottomWidth: 1, borderBottomColor: C.border, paddingTop: 18 },
  titleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 18, marginBottom: 14 },
  title:      { fontFamily: FONT.black, fontSize: 22, color: C.text },
  countBadge: { backgroundColor: C.bgMuted, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 4 },
  countText:  { fontFamily: FONT.bold, fontSize: 12, color: C.muted },

  searchRow: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: C.bg, borderWidth: 1, borderColor: C.border,
    borderRadius: 12, marginHorizontal: 18, paddingHorizontal: 14,
    marginBottom: 12, height: 44,
  },
  searchIcon:  { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontFamily: FONT.regular, fontSize: 13, color: C.text },
  clearIcon:   { fontSize: 13, color: C.muted, padding: 4 },

  filtersScroll:    { paddingHorizontal: 18, gap: 6, paddingBottom: 14 },
  filterBtn:        { backgroundColor: C.bgMuted, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 7 },
  filterBtnActive:  { backgroundColor: C.primary },
  filterText:       { fontFamily: FONT.bold, fontSize: 12, color: C.muted },
  filterTextActive: { color: "#fff" },

  body: { padding: 16, paddingBottom: 30 },

  emptyBox:     { alignItems: "center", paddingVertical: 40 },
  emptyEmoji:   { fontSize: 52, marginBottom: 12 },
  emptyTitle:   { fontFamily: FONT.black, fontSize: 15, color: C.text, marginBottom: 6 },
  emptySubtitle:{ fontFamily: FONT.regular, fontSize: 13, color: C.muted, textAlign: "center", marginBottom: 20 },
  resetBtn:     { backgroundColor: C.bgMuted, borderRadius: 10, paddingHorizontal: 16, paddingVertical: 9 },
  resetBtnText: { fontFamily: FONT.bold, fontSize: 12, color: C.primary },

  card:        { marginBottom: 12, padding: 18, borderRadius: 20 },
  cardTop:     { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 },
  serviceRow:  { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap" },
  serviceTitle:{ fontFamily: FONT.black, fontSize: 15, color: C.text },
  urgentBadge: { backgroundColor: C.errorBg, borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2 },
  urgentText:  { fontFamily: FONT.black, fontSize: 10, color: C.error },
  cardMeta:    { fontFamily: FONT.regular, fontSize: 11, color: C.muted, marginTop: 3 },

  address: { fontFamily: FONT.regular, fontSize: 12, color: C.textMed, marginBottom: 8 },

  noteBox:  { backgroundColor: C.bg, borderRadius: 10, padding: "8px 12px" as any, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 10 },
  noteText: { fontFamily: FONT.regular, fontSize: 13, color: C.text, fontStyle: "italic" },

  needsRow: { flexDirection: "row", flexWrap: "wrap", gap: 5, marginBottom: 10 },
  needTag:  { backgroundColor: C.primary + "12", borderWidth: 1, borderColor: C.primary + "30", borderRadius: 20, paddingHorizontal: 9, paddingVertical: 3 },
  needTagText: { fontFamily: FONT.bold, fontSize: 10, color: C.primaryDark ?? C.primary },

  proRow:        { flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: C.bgMuted, borderRadius: 12, padding: "10px 12px" as any, paddingHorizontal: 12, paddingVertical: 10 },
  proName:       { fontFamily: FONT.black, fontSize: 12, color: C.text },
  proRating:     { fontFamily: FONT.regular, fontSize: 11, color: C.primary },
  contactBtn:    { backgroundColor: C.primary, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  contactBtnText:{ fontFamily: FONT.bold, fontSize: 11, color: "#fff" },

  newBtn: {
    backgroundColor: C.primary,
    borderRadius: 14, paddingVertical: 15,
    alignItems: "center", marginTop: 6, ...C.shadowMd,
  },
  newBtnText: { fontFamily: FONT.black, fontSize: 15, color: "#fff" },
});
