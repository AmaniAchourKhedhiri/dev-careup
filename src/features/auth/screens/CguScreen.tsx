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

// ─── Sections ────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    title: "1. Acceptation des conditions",
    text: "En accédant ou en utilisant l'application CareUp, vous acceptez d'être lié par les présentes Conditions Générales d'Utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.",
  },
  {
    title: "2. Description du service",
    text: "CareUp est une plateforme de mise en relation entre patients et professionnels de santé à domicile (infirmiers, kinésithérapeutes, aides-soignants, sages-femmes). Nous facilitons la création de demandes de soins, le suivi des rendez-vous et la communication entre les utilisateurs.",
  },
  {
    title: "3. Inscription et compte utilisateur",
    items: [
      "Pour utiliser nos services, vous devez créer un compte en fournissant des informations exactes et complètes.",
      "Vous êtes responsable de la confidentialité de vos identifiants de connexion.",
      "Vous devez nous informer immédiatement de toute utilisation non autorisée de votre compte.",
      "CareUp se réserve le droit de suspendre ou résilier tout compte en cas de violation des présentes conditions.",
    ],
  },
  {
    title: "4. Inscription des professionnels de santé",
    items: [
      "Les professionnels de santé doivent fournir des justificatifs valides (diplômes, certifications, pièces d'identité).",
      "CareUp vérifie les documents fournis mais ne garantit pas l'exactitude ou l'authenticité des informations.",
      "Les professionnels s'engagent à exercer dans le respect des lois et réglementations en vigueur en Tunisie.",
      "Toute fausse déclaration entraînera la suppression immédiate du compte.",
    ],
  },
  {
    title: "5. Utilisation des services",
    items: [
      "Les patients peuvent créer des demandes de soins en fournissant des informations précises sur leurs besoins.",
      "Les professionnels peuvent accepter ou refuser les demandes selon leur disponibilité.",
      "Les communications entre utilisateurs doivent rester professionnelles et respectueuses.",
      "Il est interdit d'utiliser la plateforme à des fins frauduleuses ou illicites.",
    ],
  },
  {
    title: "6. Honoraires et paiements",
    items: [
      "Les tarifs des prestations sont établis entre le patient et le professionnel.",
      "CareUp peut facturer des frais de service qui seront clairement indiqués avant validation.",
      "Les paiements sont sécurisés via nos partenaires financiers.",
    ],
  },
  {
    title: "7. Annulations et remboursements",
    items: [
      "Les patients peuvent annuler une demande selon les conditions définies dans l'application.",
      "Les professionnels peuvent annuler un rendez-vous en cas d'empêchement, avec notification au patient.",
      "Les remboursements éventuels sont traités conformément à notre politique de remboursement.",
    ],
  },
  {
    title: "8. Responsabilités",
    items: [
      "CareUp agit comme intermédiaire technique et n'est pas responsable de la qualité des soins prodigués.",
      "Les professionnels de santé sont seuls responsables des actes médicaux accomplis.",
      "Les patients sont responsables des informations fournies pour leurs demandes.",
      "CareUp ne peut être tenu responsable des dommages indirects liés à l'utilisation de la plateforme.",
    ],
  },
  {
    title: "9. Propriété intellectuelle",
    text: "Tous les contenus de l'application (logos, textes, graphiques, interface) sont la propriété exclusive de CareUp ou de ses partenaires. Toute reproduction ou utilisation non autorisée est interdite.",
  },
  {
    title: "10. Données personnelles",
    text: "Le traitement de vos données personnelles est régi par notre Politique de Confidentialité, que nous vous invitons à consulter.",
  },
  {
    title: "11. Modification des conditions",
    text: "CareUp se réserve le droit de modifier les présentes conditions à tout moment. Les modifications prennent effet dès leur publication dans l'application. Votre utilisation continue des services vaut acceptation des nouvelles conditions.",
  },
  {
    title: "12. Loi applicable et juridiction",
    text: "Les présentes conditions sont régies par la loi tunisienne. Tout litige relatif à leur interprétation ou exécution relève de la compétence exclusive des tribunaux de Sousse, Tunisie.",
  },
];

// ─── Composant ───────────────────────────────────────────────────────────────

export default function CguScreen({ navigation }: Props) {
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
          <Text style={s.headerEmoji}>📋</Text>
          <Text style={s.headerTitle}>Conditions Générales{"\n"}d'Utilisation</Text>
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
            <Text style={s.contactTitle}>13. Contact</Text>
            <Text style={s.paragraph}>Pour toute question relative à ces conditions :</Text>

            {[
              { icon: "mail-outline", text: "legal@careup.tn" },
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

  // Header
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

  // Scroll
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },

  // Card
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
  },

  // List items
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

  // Contact card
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

  // Footer
  copyright: {
    fontSize: 12,
    color: C.muted,
    textAlign: "center",
    fontFamily: FONT.regular,
    marginTop: 8,
  },
});
