import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, TextInput,
  StyleSheet, SafeAreaView, StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Btn from "../../../ui/components/Btn";
import { C, FONT } from "../../../theme/colors";

// ─── Types ────────────────────────────────────────────────────────────────────

type Service = {
  id: number;
  emoji: string;
  name: string;
  desc: string;
  color: string;
  needs: string[];
};

type Props = {
  navigation: any;
};

// ─── Données ──────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  { id: 1, emoji: "💊", name: "Soins infirmiers",  desc: "Pansements, injections",  color: C.primary,   needs: ["Matériel stérile", "Pansement", "Injection IV"] },
  { id: 2, emoji: "🦴", name: "Kinésithérapie",    desc: "Rééducation",             color: "#6c63ff",   needs: ["Rééducation", "Mobilisation"]                   },
  { id: 3, emoji: "👶", name: "Sage-femme",         desc: "Suivi grossesse",         color: "#ff6584",   needs: ["Prénatal", "Post-natal"]                        },
  { id: 4, emoji: "🤲", name: "Aide-soignant",      desc: "Assistance quotidienne",  color: C.warning,   needs: ["Toilette", "Repas"]                             },
  { id: 5, emoji: "❤️", name: "Soins cardiaques",   desc: "Monitoring cœur",         color: C.error,     needs: ["ECG", "Tension"]                                },
  { id: 6, emoji: "🧘", name: "Soins palliatifs",   desc: "Accompagnement doux",     color: "#5c9be0",   needs: ["Douleur", "Confort"]                            },
];

const STEPS = ["Service", "Formulaire"];

// ─── Composant ───────────────────────────────────────────────────────────────

export default function NewRequestScreen({ navigation }: Props) {
  const [step,  setStep]  = useState<number>(1);
  const [sel,   setSel]   = useState<Service | null>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [date,  setDate]  = useState<string>("");
  const [time,  setTime]  = useState<string>("");
  const [addr,  setAddr]  = useState<string>("");

  const toggleNeed = (n: string) =>
    setNeeds((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  const handleChooseService = (svc: Service) => {
    setSel(svc);
    setNeeds([]);
    setStep(2);
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#001551" />

      <View style={{ flex: 1 }}>
        {/* ── En-tête avec stepper ── */}
        <LinearGradient
          colors={C.gradNavy}
          start={{ x: 0, y: 0 }}
          end={{ x: 0.6, y: 1 }}
          style={s.header}
        >
          <View style={s.headerTop}>
            <TouchableOpacity
              style={s.backBtn}
              onPress={() => (step === 1 ? navigation.goBack() : setStep(1))}
            >
              <Text style={s.backIcon}>‹</Text>
            </TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={s.stepLabel}>Étape {step}/2</Text>
              <Text style={s.stepTitle}>
                {step === 1 ? "Choisir un service" : sel?.name}
              </Text>
            </View>
            {sel && <Text style={{ fontSize: 28 }}>{sel.emoji}</Text>}
          </View>

          {/* Stepper */}
          <View style={s.stepper}>
            {STEPS.map((st, i) => (
              <React.Fragment key={i}>
                <View style={s.stepItem}>
                  <View
                    style={[
                      s.stepDot,
                      i < step - 1 && s.stepDotDone,
                      i === step - 1 && s.stepDotActive,
                    ]}
                  >
                    <Text style={s.stepDotText}>
                      {i < step - 1 ? "✓" : String(i + 1)}
                    </Text>
                  </View>
                  <Text style={[s.stepName, i === step - 1 && s.stepNameActive]}>
                    {st}
                  </Text>
                </View>
                {i < STEPS.length - 1 && (
                  <View style={[s.stepLine, step > 1 && s.stepLineDone]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </LinearGradient>

        {/* ── STEP 1 : Grille des services ── */}
        {step === 1 && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={s.servicesGrid}
          >
            {SERVICES.map((svc) => (
              <TouchableOpacity
                key={svc.id}
                style={s.serviceCard}
                onPress={() => handleChooseService(svc)}
                activeOpacity={0.8}
              >
                <View style={[s.serviceIcon, { backgroundColor: svc.color + "15" }]}>
                  <Text style={{ fontSize: 24 }}>{svc.emoji}</Text>
                </View>
                <Text style={s.serviceName}>{svc.name}</Text>
                <Text style={s.serviceDesc}>{svc.desc}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* ── STEP 2 : Formulaire ── */}
        {step === 2 && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={s.formBody}
          >
            {/* Date */}
            <View style={s.inputWrapper}>
              <Text style={s.inputLabel}>
                Date souhaitée <Text style={{ color: C.error }}>*</Text>
              </Text>
              <View style={s.inputRow}>
                <Text style={s.inputIcon}>📅</Text>
                <TextInput
                  value={date}
                  onChangeText={setDate}
                  placeholder="JJ/MM/AAAA"
                  placeholderTextColor={C.muted}
                  style={s.input}
                />
              </View>
            </View>

            {/* Heure */}
            <View style={s.inputWrapper}>
              <Text style={s.inputLabel}>
                Heure souhaitée <Text style={{ color: C.error }}>*</Text>
              </Text>
              <View style={s.inputRow}>
                <Text style={s.inputIcon}>🕐</Text>
                <TextInput
                  value={time}
                  onChangeText={setTime}
                  placeholder="HH:MM"
                  placeholderTextColor={C.muted}
                  style={s.input}
                />
              </View>
            </View>

            {/* Adresse */}
            <View style={s.textAreaWrapper}>
              <Text style={s.inputLabel}>
                Adresse <Text style={{ color: C.error }}>*</Text>
              </Text>
              <TextInput
                value={addr}
                onChangeText={setAddr}
                placeholder="Ex. 12 rue Habib Thameur, Ariana"
                placeholderTextColor={C.muted}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                style={s.textArea}
              />
            </View>

            {/* Besoins spécifiques */}
            {sel && sel.needs.length > 0 && (
              <View style={s.needsWrapper}>
                <Text style={s.inputLabel}>Besoins spécifiques</Text>
                <View style={s.needsRow}>
                  {sel.needs.map((n) => (
                    <TouchableOpacity
                      key={n}
                      style={[s.needChip, needs.includes(n) && s.needChipActive]}
                      onPress={() => toggleNeed(n)}
                    >
                      <Text
                        style={[s.needChipText, needs.includes(n) && s.needChipTextActive]}
                      >
                        {needs.includes(n) ? "✓ " : ""}{n}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <Btn
              variant="primary"
              size="lg"
              full
              icon="✓"
              onPress={() => navigation.getParent()?.navigate("DemandesTab")}
            >
              ENVOYER LA DEMANDE
            </Btn>
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },

  // Header
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 18,
    overflow: "hidden",
  },
  headerTop: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 14 },
  backBtn: {
    width: 34, height: 34, borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1, borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  backIcon:      { fontSize: 20, color: "#fff", lineHeight: 24 },
  stepLabel:     { fontSize: 11, fontFamily: FONT.regular,   color: "rgba(255,255,255,0.55)" },
  stepTitle:     { fontSize: 16, fontFamily: FONT.extraBold, color: "#fff" },

  // Stepper
  stepper:       { flexDirection: "row", alignItems: "center", paddingHorizontal: 2 },
  stepItem:      { alignItems: "center", gap: 3 },
  stepDot: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  stepDotActive: { backgroundColor: C.primary },
  stepDotDone:   { backgroundColor: C.success },
  stepDotText:   { fontSize: 11, fontFamily: FONT.extraBold, color: "#fff" },
  stepName:      { fontSize: 9,  fontFamily: FONT.bold,      color: "rgba(255,255,255,0.5)" },
  stepNameActive:{ color: "#fff" },
  stepLine:      { flex: 1, height: 2, backgroundColor: "rgba(255,255,255,0.2)", marginHorizontal: 5, marginBottom: 14 },
  stepLineDone:  { backgroundColor: C.success },

  // Services grid
  servicesGrid: { flexDirection: "row", flexWrap: "wrap", padding: 14, gap: 10 },
  serviceCard: {
    width: "47%",
    backgroundColor: C.white,
    borderWidth: 1.5, borderColor: C.border,
    borderRadius: 16, padding: 14,
    ...C.shadowCard,
  },
  serviceIcon: {
    width: 44, height: 44, borderRadius: 14,
    alignItems: "center", justifyContent: "center",
    marginBottom: 10,
  },
  serviceName:   { fontSize: 12, fontFamily: FONT.extraBold, color: C.text,    marginBottom: 3 },
  serviceDesc:   { fontSize: 10, fontFamily: FONT.regular,   color: C.muted,   lineHeight: 15 },

  // Form
  formBody: { padding: 18, paddingBottom: 30 },

  inputWrapper: { marginBottom: 16 },
  inputLabel:   { fontSize: 11, fontFamily: FONT.bold, color: C.textMed, marginBottom: 5, textTransform: "uppercase" },
  inputRow:     { flexDirection: "row", alignItems: "center", backgroundColor: C.white, borderWidth: 1.5, borderColor: C.border, borderRadius: 12, paddingHorizontal: 12 },
  inputIcon:    { fontSize: 16, marginRight: 8 },
  input:        { flex: 1, fontSize: 13, fontFamily: FONT.regular, color: C.text, paddingVertical: 12 },

  textAreaWrapper: { marginBottom: 16 },
  textArea: {
    backgroundColor: C.white,
    borderWidth: 1.5, borderColor: C.border,
    borderRadius: 12, padding: 12,
    fontSize: 13, fontFamily: FONT.regular,
    color: C.text, minHeight: 80,
  },

  // Needs
  needsWrapper:      { marginBottom: 20 },
  needsRow:          { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  needChip: {
    backgroundColor: C.bgMuted,
    borderWidth: 1, borderColor: C.border,
    borderRadius: 18, paddingHorizontal: 14, paddingVertical: 7,
  },
  needChipActive:    { backgroundColor: C.primary, borderColor: C.primary },
  needChipText:      { fontSize: 12, fontFamily: FONT.bold, color: C.textMed },
  needChipTextActive:{ color: "#fff" },
});
