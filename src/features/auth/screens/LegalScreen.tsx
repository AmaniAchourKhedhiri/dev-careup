import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import { C, FONT } from "../../../theme/colors";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  navigation: any;
}

// ─── Sections ─────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    title: "1. Introduction",
    text: "CareUp s'engage à protéger la vie privée de ses utilisateurs. Cette politique explique comment nous collectons, utilisons, partageons et protégeons vos informations personnelles lorsque vous utilisez notre application et nos services.",
  },
  {
    title: "2. Informations que nous collectons",
    intro: "Nous pouvons collecter les types d'informations suivants :",
    items: [
      "Informations d'identification : nom, prénom, email, téléphone, date de naissance, genre",
      "Informations de localisation : gouvernorat et délégation pour vous mettre en relation avec des professionnels proches",
      "Informations de santé : données relatives aux soins demandés (uniquement ce qui est nécessaire à la prestation)",
      "Informations de paiement : si applicable, via nos partenaires de paiement sécurisés",
      "Informations d'utilisation : interactions avec l'application, préférences, historique des demandes",
    ],
  },
  {
    title: "3. Comment nous utilisons vos informations",
    intro: "Vos informations sont utilisées pour :",
    items: [
      "Fournir, maintenir et améliorer nos services",
      "Vous mettre en relation avec des professionnels de santé appropriés",
      "Traiter vos demandes de soins et gérer votre compte",
      "Vous envoyer des notifications importantes (confirmations, rappels)",
      "Respecter nos obligations légales et réglementaires",
    ],
  },
  {
    title: "4. Partage des informations",
    intro: "Nous ne vendons pas vos informations personnelles. Nous pouvons les partager avec :",
    items: [
      "Les professionnels de santé avec qui vous êtes mis en relation pour la prestation de soins",
      "Nos partenaires de confiance (Connect, Honoris, Upsat) pour améliorer nos services",
      "Les autorités si requis par la loi",
    ],
  },
  {
    title: "5. Sécurité des données",
    text: "Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles pour protéger vos informations contre l'accès non autorisé, la perte ou la divulgation. Vos données sont stockées de manière sécurisée et l'accès est limité au personnel autorisé.",
  },
  {
    title: "6. Vos droits",
    intro: "Conformément à la réglementation, vous disposez des droits suivants :",
    items: [
      "Droit d'accès à vos données personnelles",
      "Droit de rectification des données inexactes",
      "Droit à l'effacement (droit à l'oubli)",
      "Droit à la limitation du traitement",
      "Droit d'opposition au traitement",
      "Droit à la portabilité des données",
    ],
  },
  {
    title: "7. Cookies et technologies similaires",
    text: "Notre application utilise des cookies et technologies similaires pour améliorer votre expérience, analyser le trafic et personnaliser le contenu. Vous pouvez gérer vos préférences dans les paramètres de votre appareil.",
  },
  {
    title: "8. Modifications de cette politique",
    text: "Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. Les modifications seront publiées dans l'application avec une date de révision mise à jour. Nous vous encourageons à consulter régulièrement cette page.",
  },
];

// ─── Composant ───────────────────────────────────────────────────────────────

export default function LegalScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      {/* ── Header gradient ── */}
      <LinearGradient
        colors={C.gradNavy}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.6, y: 1 }}
        style={s.header}
      >
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={s.headerContent}>
          <Text style={s.headerEmoji}>🔒</Text>
          <Text style={s.headerTitle}>Politique de{"\n"}Confidentialité</Text>
          <View style={s.badge}>
            <Text style={s.badgeText}>Mise à jour : Mars 2025</Text>
          </View>
        </View>
      </LinearGradient>

      {/* ── Contenu ── */}
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {SECTIONS.map((section, index) => (
          <View key={index} style={s.card}>
            <View style={s.cardHeader}>
              <View style={s.dot} />
              <Text style={s.cardTitle}>{section.title}</Text>
            </View>

            {"intro" in section && section.intro ? (
              <Text style={s.paragraph}>{section.intro}</Text>
            ) : null}

            {"text" in section && section.text ? (
              <Text style={s.paragraph}>{section.text}</Text>
            ) : null}

            {"items" in section && section.items
              ? section.items.map((item, i) => (
                  <View key={i} style={s.listItem}>
                    <View style={s.bullet} />
                    <Text style={s.listText}>{item}</Text>
                  </View>
                ))
              : null}
          </View>
        ))}

        {/* ── Contact ── */}
        <View style={s.contactCard}>
          <LinearGradient
            colors={["#e8f0ff", "#f0faff"]}
            style={s.contactGradient}
          >
            <Text style={s.contactTitle}>9. Contact</Text>
            <Text style={s.paragraph}>
              Pour toute question concernant cette politique ou l'utilisation de vos données :
            </Text>

            {[
              { icon: "mail-outline", text: "privacy@careup.tn" },
              { icon: "call-outline", text: "+216 29 223 118" },
              { icon: "location-outline", text: "Rue Victor Hugo, Imm. Mahjoub, 3ème étage, App. C1, Sousse" },
            ].map((item, i) => (
              <View key={i} style={s.contactRow}>
                <Ionicons name={item.icon as any} size={16} color={C.primary} />
                <Text style={s.contactText}>{item.text}</Text>
              </View>
            ))}
          </LinearGradient>
        </View>

        <Text style={s.copyright}>© 2025 CareUp. Tous droits réservés.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f5f8ff",
  },
  header: {
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  headerContent: {
    alignItems: "center",
  },
  headerEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontFamily: FONT.extraBold,
    color: "#fff",
    textAlign: "center",
    lineHeight: 30,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 12,
    fontFamily: FONT.semiBold,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#001551",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.primary,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: FONT.bold,
    color: C.navy,
    flex: 1,
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: C.textMuted,
    fontFamily: FONT.regular,
    textAlign: "justify",
    marginBottom: 8,
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 10,
  },
  bullet: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: C.primary,
    marginTop: 8,
    flexShrink: 0,
  },
  listText: {
    fontSize: 14,
    lineHeight: 22,
    color: C.textMuted,
    fontFamily: FONT.regular,
    flex: 1,
  },
  contactCard: {
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
    shadowColor: "#001551",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  contactGradient: {
    padding: 18,
  },
  contactTitle: {
    fontSize: 15,
    fontFamily: FONT.bold,
    color: C.navy,
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginTop: 10,
  },
  contactText: {
    fontSize: 14,
    color: C.textMuted,
    fontFamily: FONT.regular,
    flex: 1,
    lineHeight: 20,
  },
  copyright: {
    fontSize: 12,
    color: C.muted,
    textAlign: "center",
    fontFamily: FONT.regular,
    marginTop: 8,
  },
});
