import React, { useState, useMemo } from "react";
import {
  View, Text, TouchableOpacity, ScrollView, Image, Modal,
  StyleSheet, SafeAreaView, StatusBar, TextInput, ActivityIndicator,
  FlatList, Platform,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Feather from "react-native-vector-icons/Feather";
import { useTranslation } from "react-i18next";
import { useAppDispatch } from "../../../app/hooks";
import { setSession } from "../authSlice";
import { registerPatientApi, registerProApi } from "../authApi";
import { C, FONT } from "../../../theme/colors";

/* ═══════════════════════════════════════════════════════════
   TUNISIA GEO DATA
═══════════════════════════════════════════════════════════ */
const GEO: Record<string, string[]> = {
  "Tunis":     ["Bab Bhar","Bab Souika","El Kabaria","El Menzah","El Omrane","La Goulette","Le Bardo","Médina","Séjoumi"],
  "Ariana":    ["Ariana Ville","Ettadhamen","La Soukra","Mnihla","Raoued","Sidi Thabet","Kalâat el-Andalous","Borj El Baccouche"],
  "Ben Arous": ["Ben Arous","Bou Mhel el-Bassatine","El Mourouj","Ezzahra","Fouchana","Hammam Chott","Hammam Lif","Medina Jedida","Mégrine","Mohamedia","Rades"],
  "Manouba":   ["Manouba","Borj El Amri","Douar Hicher","El Bassatine","Jedaïda","Oued Ellil","Tebourba","Den Den"],
  "Nabeul":    ["Nabeul","Dar Chaabane","El Haouaria","Grombalia","Hammamet","Kelibia","Korba","Menzel Bouzelfa","Menzel Temime","Soliman","Takelsa","Béni Khiar"],
  "Zaghouan":  ["Zaghouan","El Fahs","Bir Mcherga","Nadhour","Saouaf","Ez-Zriba"],
  "Bizerte":   ["Bizerte Nord","Bizerte Sud","Ghezala","Joumine","Mateur","Menzel Bourguiba","Ras Jebel","Sejnane","Tinja","Utique"],
  "Béja":      ["Béja Nord","Béja Sud","Amdoun","Goubellat","Medjez el-Bab","Nefza","Téboursouk","Testour","Thibar"],
  "Jendouba":  ["Jendouba","Ain Draham","Balta-Bou Aouane","Bou Salem","Fernana","Ghardimaou","Oued Meliz","Tabarka"],
  "Le Kef":    ["Le Kef","Dahmani","El Ksour","Jerissa","Kalaat Senan","Kalaat Khasba","Nebeur","Sakiet Sidi Youssef","Sers","Tajerouine","Touiref"],
  "Siliana":   ["Siliana","Bargou","Bou Arada","El Aroussa","El Krib","Gaâfour","Kesra","Makthar","Rouhia","Sidi Bou Rouis"],
  "Sousse":    ["Sousse Médina","Sousse Riadh","Sousse Jawhara","Sousse Sidi Abdelhamid","Akouda","Bouficha","Enfidha","Hammam Sousse","Hergla","Kalâa Kebira","Kondar","M'saken","Sidi Bou Ali","Sidi El Hani"],
  "Monastir":  ["Monastir","Bekalta","Bembla","Beni Hassen","Jammel","Ksar Hellal","Ksibet el-Mediouni","Ouerdanine","Sahline","Sayada-Lamta-Bou Hajar","Téboulba","Zeramdine"],
  "Mahdia":    ["Mahdia","Bou Merdes","Chebba","Chorbane","El Jem","Essouassi","Hebira","Ksour Essaf","La Chebba","Melloulèche","Ouled Chamakh","Sidi Alouane"],
  "Sfax":      ["Sfax Ville","Sfax Ouest","Agareb","Bir Ali Ben Khalifa","Djebeniana","El Amra","El Hencha","Graïba","Jebiniana","Kerkennah","Mahres","Menzel Chaker","Sakiet Eddaïer","Sakiet Ezzit","Skhira","Thyna","Bir Salah"],
  "Kairouan":  ["Kairouan Nord","Kairouan Sud","Bouhajla","Chebika","Cherarda","El Alâa","Haffouz","Hajeb El Ayoun","Menzel Mehiri","Nasrallah","Oued Haffouz","Sbikha"],
  "Kasserine": ["Kasserine Nord","Kasserine Sud","Ezzouhour","Fériana","Foussana","Hassi El Ferid","Jdiliane","Majel Bel Abbès","Sbeïtla","Sbiba","Thala","Hidra"],
  "Sidi Bouzid":["Sidi Bouzid","Bir El Hafey","Cebbala Ouled Asker","Jilma","Mazzouna","Menzel Bouzaïane","Meknassy","Ouled Haffouz","Regueb","Sidi Ali Ben Aoun","Souk Jedid"],
  "Gabès":     ["Gabès Médina","Gabès Ouest","Gabès Sud","El Hamma","Ghannouch","Mareth","Matmata","Metouia","Menzel El Habib","Nouvelle Matmata","Oudhref"],
  "Médenine":  ["Médenine Nord","Médenine Sud","Ben Gardane","Beni Khedache","Djerba-Ajim","Djerba-Houmt Souk","Djerba-Midoun","Sidi Makhlouf","Zarzis"],
  "Tataouine": ["Tataouine Nord","Tataouine Sud","Bir Lahmar","Dehiba","Ghomrassen","Remada","Smar"],
  "Gafsa":     ["Gafsa Nord","Gafsa Sud","Belkhir","El Guettar","El Ksar","Mdhilla","Métlaoui","Moularès","Redeyef","Sned"],
  "Tozeur":    ["Tozeur","Degache","Hazoua","Nefta","Tamerza"],
  "Kébili":    ["Kébili Nord","Kébili Sud","Douz Nord","Douz Sud","Faouar","Souk Lahad"],
};
const GOV_NAMES = Object.keys(GEO);
const PROFESSIONS = [
  "Infirmier(ère)","Kinésithérapeute","Aide-soignant(e)","Sage-femme",
  "Orthophoniste","Ergothérapeute","Diététicien(ne)","Psychologue",
];

/* ═══════════════════════════════════════════════════════════
   PICKER MODAL
═══════════════════════════════════════════════════════════ */
function PickerModal({ visible, title, items, selected, onSelect, onClose }: {
  visible: boolean; title: string; items: string[];
  selected: string; onSelect: (v: string) => void; onClose: () => void;
}) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const filtered = items.filter((i) => i.toLowerCase().includes(search.toLowerCase()));
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={pm.overlay}>
        <View style={pm.sheet}>
          <View style={pm.handle} />
          <Text style={pm.title}>{title}</Text>
          <View style={pm.searchRow}>
            <Feather name="search" size={15} color={C.muted} style={{ marginRight: 8 }} />
            <TextInput
              value={search} onChangeText={setSearch}
              placeholder={t("common.search")} placeholderTextColor={C.muted}
              style={pm.searchInput} autoCorrect={false}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <Feather name="x" size={15} color={C.muted} />
              </TouchableOpacity>
            )}
          </View>
          <FlatList
            data={filtered} keyExtractor={(i) => i} style={{ maxHeight: 360 }}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[pm.item, selected === item && pm.itemActive]}
                onPress={() => { onSelect(item); onClose(); setSearch(""); }}
              >
                <Text style={[pm.itemText, selected === item && pm.itemTextActive]}>{item}</Text>
                {selected === item && <Feather name="check" size={16} color={C.primary} />}
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={{ padding: 24, alignItems: "center" }}>
                <Text style={{ fontFamily: FONT.regular, fontSize: 14, color: C.muted }}>{t("common.noResult")}</Text>
              </View>
            }
          />
          <TouchableOpacity style={pm.closeBtn} onPress={onClose}>
            <Text style={pm.closeBtnText}>{t("common.close")}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
const pm = StyleSheet.create({
  overlay:       { flex: 1, backgroundColor: "rgba(0,21,81,0.45)", justifyContent: "flex-end" },
  sheet:         { backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 20, paddingTop: 12, paddingBottom: Platform.OS === "ios" ? 34 : 20 },
  handle:        { width: 40, height: 4, borderRadius: 2, backgroundColor: C.border, alignSelf: "center", marginBottom: 16 },
  title:         { fontFamily: FONT.black, fontSize: 16, color: C.text, marginBottom: 14 },
  searchRow:     { flexDirection: "row", alignItems: "center", backgroundColor: C.bgMuted, borderRadius: 12, paddingHorizontal: 12, marginBottom: 10, height: 42 },
  searchInput:   { flex: 1, fontFamily: FONT.regular, fontSize: 14, color: C.text },
  item:          { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 13, paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: C.border + "66" },
  itemActive:    { backgroundColor: C.primary + "08" },
  itemText:      { fontFamily: FONT.regular, fontSize: 14, color: C.text },
  itemTextActive:{ fontFamily: FONT.black, color: C.primary },
  closeBtn:      { marginTop: 16, backgroundColor: C.bgMuted, borderRadius: 14, paddingVertical: 14, alignItems: "center" },
  closeBtnText:  { fontFamily: FONT.black, fontSize: 14, color: C.textMed },
});

/* ═══════════════════════════════════════════════════════════
   SELECT BUTTON
═══════════════════════════════════════════════════════════ */
function SelectBtn({ value, placeholder, onPress, disabled }: any) {
  return (
    <TouchableOpacity
      style={[s.selectBtn, disabled && s.selectBtnDisabled]}
      onPress={onPress} disabled={disabled} activeOpacity={0.8}
    >
      <Text style={[s.selectBtnText, !value && s.selectBtnPlaceholder]} numberOfLines={1}>
        {value || placeholder}
      </Text>
      <Feather name="chevron-down" size={16} color={C.muted} />
    </TouchableOpacity>
  );
}

/* ═══════════════════════════════════════════════════════════
   INPUT ROW avec Feather icon
═══════════════════════════════════════════════════════════ */
function InputField({ label, icon, value, onChangeText, placeholder, keyboardType, secure, showToggle, onToggle }: any) {
  return (
    <View style={s.fieldWrap}>
      <Text style={s.fieldLabel}>{label}</Text>
      <View style={s.inputRow}>
        {icon && <Feather name={icon} size={16} color="#aaa" style={s.inputIcon} />}
        <TextInput
          style={[s.input, showToggle && { flex: 1 }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#aaa"
          keyboardType={keyboardType ?? "default"}
          secureTextEntry={secure ?? false}
          autoCapitalize="none"
          autoCorrect={false}
        />
        {showToggle && (
          <TouchableOpacity onPress={onToggle} style={s.eyeBtn}>
            <Feather name={secure ? "eye-off" : "eye"} size={17} color="#aaa" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN
═══════════════════════════════════════════════════════════ */
export default function RegisterScreen({ navigation }: any) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const [tab,        setTab]        = useState<"patient" | "pro">("patient");
  const [firstName,  setFirstName]  = useState("");
  const [lastName,   setLastName]   = useState("");
  const [phone,      setPhone]      = useState("");
  const [email,      setEmail]      = useState("");
  const [password,   setPassword]   = useState("");
  const [confirm,    setConfirm]    = useState("");
  const [showPass,   setShowPass]   = useState(false);
  const [showConf,   setShowConf]   = useState(false);
  const [dob,        setDob]        = useState("");
  const [gender,     setGender]     = useState<"MALE" | "FEMALE" | "">("");
  const [gov,        setGov]        = useState("");
  const [delegation, setDelegation] = useState("");
  const [profession, setProfession] = useState("");
  const [accepted,   setAccepted]   = useState(false);
  const [hasFile,    setHasFile]    = useState(false);
  const [loading,    setLoading]    = useState(false);
  const [apiError,   setApiError]   = useState<string | null>(null);

  const [showGov,  setShowGov]  = useState(false);
  const [showDel,  setShowDel]  = useState(false);
  const [showProf, setShowProf] = useState(false);

  const handleGovSelect = (v: string) => { setGov(v); setDelegation(""); };

  const handleRegister = async () => {
    if (!accepted) { setApiError(t("validation.termsRequired")); return; }
    setLoading(true); setApiError(null);
    try {
      const common = { date_of_birth: dob, phone, email, password, password_confirmation: confirm, gender: (gender || "MALE") as "MALE" | "FEMALE", governorate: gov, delegation };
      let result;
      if (tab === "patient") {
        result = await registerPatientApi({ ...common, firstName, lastName });
      } else {
        result = await registerProApi({ ...common, fullName: `${firstName} ${lastName}`.trim(), profession, diplomaFile: { uri: "", name: "", type: "" } });
      }
      const token = result?.data?.access_token ?? result?.access_token;
      const user  = result?.data?.user ?? result?.user;
      if (token && user) dispatch(setSession({ token, user }));
      else navigation.navigate("Login");
    } catch (e: any) {
      setApiError(e?.response?.data?.message ?? t("auth.register.errorServer"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />

      {/* ── Fond dégradé plein écran ── */}
      <LinearGradient colors={C.gradNavy} start={{ x: 0, y: 0 }} end={{ x: 0.6, y: 1 }} style={s.bg}>
        <View style={s.blobTR} />
        <View style={s.blobBL} />

        {/* Bouton retour — flèche Feather */}
        <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color="#fff" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          {/* Titre au-dessus de la carte */}
          <View style={s.topSection}>
        <Text style={s.screenTitle}>{t("auth.register.title").toUpperCase()}</Text>
        </View>

          {/* ── Carte blanche ── */}
          <View style={s.card}>

            {/* Erreur */}
            {!!apiError && (
              <View style={s.errorBox}>
                <Text style={s.errorText}>⚠️  {apiError}</Text>
              </View>
            )}

            {/* ── Tabs Patient / Professionnel ── */}
            <View style={s.tabsInner}>
              {(["patient", "pro"] as const).map((id) => (
                <TouchableOpacity
                  key={id}
                  style={[s.tab, tab === id && s.tabActive]}
                  onPress={() => setTab(id)}
                >
                  <Feather
                    name={id === "patient" ? "user" : "briefcase"}
                    size={15}
                    color={tab === id ? "#fff" : C.muted}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={[s.tabText, tab === id && s.tabTextActive]}>
                    {id === "patient" ? t("auth.tabs.patient") : t("auth.tabs.professional")}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* ════ FORMULAIRE COMMUN ════ */}
            {/* Prénom + Nom */}
            <View style={s.row}>
              <View style={{ flex: 1 }}>
                <InputField label={t("auth.register.firstName")} icon="user" value={firstName} onChangeText={setFirstName} placeholder={t("auth.register.firstNamePlaceholder")} />
              </View>
              <View style={{ flex: 1 }}>
                <InputField label={t("auth.register.lastName")} icon="user" value={lastName} onChangeText={setLastName} placeholder={t("auth.register.lastNamePlaceholder")} />
              </View>
            </View>

            {/* Date de naissance */}
            <InputField label={t("auth.register.dateOfBirth")} icon="calendar" value={dob} onChangeText={setDob} placeholder={t("auth.register.dateOfBirthPlaceholder")} keyboardType="numeric" />

            {/* Téléphone */}
            <InputField label={t("auth.register.phone")} icon="phone" value={phone} onChangeText={setPhone} placeholder={t("auth.register.phonePlaceholder")} keyboardType="phone-pad" />

            {/* Email */}
            <InputField label={t("auth.register.email")} icon="mail" value={email} onChangeText={setEmail} placeholder={t("auth.register.emailPlaceholder")} keyboardType="email-address" />

            {/* Mot de passe */}
            <InputField label={t("auth.register.password")} icon="lock" value={password} onChangeText={setPassword} placeholder={t("auth.register.passwordPlaceholder")} secure={!showPass} showToggle onToggle={() => setShowPass(!showPass)} />

            {/* Confirmation */}
            <InputField label={t("auth.register.confirmPassword")} icon="lock" value={confirm} onChangeText={setConfirm} placeholder={t("auth.register.confirmPasswordPlaceholder")} secure={!showConf} showToggle onToggle={() => setShowConf(!showConf)} />

            {/* Genre — seulement pour patient */}
            {tab === "patient" && (
              <View style={s.fieldWrap}>
                <Text style={s.fieldLabel}>{t("auth.register.gender")}</Text>
                <View style={s.genderRow}>
                  {(["MALE", "FEMALE"] as const).map((g) => (
                    <TouchableOpacity key={g} style={[s.genderBtn, gender === g && s.genderBtnActive]} onPress={() => setGender(g)}>
                      <Feather name={g === "MALE" ? "user" : "user"} size={14} color={gender === g ? C.primary : C.muted} style={{ marginRight: 6 }} />
                      <Text style={[s.genderText, gender === g && s.genderTextActive]}>
                        {g === "MALE" ? t("auth.register.male") : t("auth.register.female")}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Gouvernorat */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>{t("auth.register.governorate")}</Text>
              <SelectBtn value={gov} placeholder={t("auth.register.selectGovernorate")} onPress={() => setShowGov(true)} />
            </View>

            {/* Délégation */}
            <View style={s.fieldWrap}>
              <Text style={s.fieldLabel}>{t("auth.register.delegation")}</Text>
              <SelectBtn
                value={delegation}
                placeholder={gov ? t("auth.register.selectDelegation") : t("auth.register.selectGovernorate")}
                onPress={() => gov && setShowDel(true)}
                disabled={!gov}
              />
            </View>

            {/* Profession — seulement pour pro */}
            {tab === "pro" && (
              <>
                <View style={s.fieldWrap}>
                  <Text style={s.fieldLabel}>{t("auth.register.profession")}</Text>
                  <SelectBtn value={profession} placeholder={t("auth.register.selectProfession")} onPress={() => setShowProf(true)} />
                </View>

                {/* Diplôme */}
                <View style={s.fieldWrap}>
                  <Text style={s.fieldLabel}>{t("auth.register.diploma")}</Text>
                  <TouchableOpacity style={[s.diplomaBox, hasFile && s.diplomaBoxDone]} onPress={() => setHasFile(true)} activeOpacity={0.8}>
                    <Feather name={hasFile ? "check-circle" : "upload"} size={28} color={hasFile ? C.success : C.primary} style={{ marginBottom: 8 }} />
                    <Text style={[s.diplomaTitle, { color: hasFile ? C.success : C.primary }]}>
                      {hasFile ? "diplome_infirmier.pdf sélectionné" : t("auth.register.diplomaUpload")}
                    </Text>
                    <Text style={s.diplomaSub}>PDF, JPG, PNG — Max 10 Mo</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}

            {/* CGU */}
            <TouchableOpacity style={s.termsRow} onPress={() => setAccepted(!accepted)} activeOpacity={0.7}>
              <View style={[s.checkbox, accepted && s.checkboxActive]}>
                {accepted && <Feather name="check" size={12} color="#fff" />}
              </View>
              <Text style={s.termsText}>
                {t("auth.register.acceptTerms") + " "}
                <Text style={s.termsLink} onPress={() => navigation.navigate("Cgu")}>
                  {t("auth.register.termsLink")}
                </Text>
                {" et "}
                <Text style={s.termsLink} onPress={() => navigation.navigate("Legal")}>
                  politique de confidentialité
                </Text>
                {" CareUp"}
              </Text>
            </TouchableOpacity>

            {/* Bouton créer */}
            <TouchableOpacity style={[s.submitBtn, loading && { opacity: 0.75 }]} onPress={handleRegister} disabled={loading} activeOpacity={0.85}>
              <LinearGradient colors={C.gradPrimary ?? [C.primary, C.primaryDark]} start={{ x:0, y:0 }} end={{ x:1, y:0 }} style={s.submitGrad}>
                {loading
                  ? <ActivityIndicator color="#fff" />
                  : <Text style={s.submitText}>{t("auth.register.submit")}</Text>}
              </LinearGradient>
            </TouchableOpacity>

            {/* Séparateur */}
            <View style={s.divider}>
              <View style={s.divLine} />
              <Text style={s.divText}>{t("auth.social.dividerOrRegister")}</Text>
              <View style={s.divLine} />
            </View>

            {/* Social */}
            <TouchableOpacity style={s.socialBtnFull} activeOpacity={0.8}>
              <View style={s.socialCircle}>
                <Image source={require("../../../../assets/social/googlee.png")} style={s.socialIcon} resizeMode="contain" />
              </View>
              <Text style={s.socialBtnText}>{t("auth.social.continueWithGoogle")}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.socialBtnFull, { marginTop: 10 }]} activeOpacity={0.8}>
              <View style={s.socialCircle}>
                <Image source={require("../../../../assets/social/facebook.png")} style={s.socialIcon} resizeMode="contain" />
              </View>
              <Text style={s.socialBtnText}>{t("auth.social.continueWithFacebook")}</Text>
            </TouchableOpacity>

            {/* Déjà un compte */}
            <View style={s.bottomRow}>
              <Text style={s.bottomText}>{t("auth.register.hasAccount")}  </Text>
              <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={s.link}>{t("auth.register.loginLink")}</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </LinearGradient>

      {/* PICKERS */}
      <PickerModal visible={showGov} title={t("auth.register.governorate")} items={GOV_NAMES} selected={gov} onSelect={handleGovSelect} onClose={() => setShowGov(false)} />
      <PickerModal visible={showDel} title={t("auth.register.delegation")} items={GEO[gov] ?? []} selected={delegation} onSelect={setDelegation} onClose={() => setShowDel(false)} />
      <PickerModal visible={showProf} title={t("auth.register.profession")} items={PROFESSIONS} selected={profession} onSelect={setProfession} onClose={() => setShowProf(false)} />
    </SafeAreaView>
  );
}

/* ═══════════════════════════════════════════════════════════
   STYLES
═══════════════════════════════════════════════════════════ */
const s = StyleSheet.create({
  safe: { flex: 1 },
  bg:   { flex: 1 },

  blobTR: { position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: 100, backgroundColor: "rgba(5,196,220,0.10)" },
  blobBL: { position: "absolute", bottom: 100, left: -50, width: 160, height: 160, borderRadius: 80, backgroundColor: "rgba(5,196,220,0.07)" },

  backBtn: { position: "absolute", top: 14, left: 16, zIndex: 10, padding: 6 },

  scroll: { paddingTop: 70, paddingBottom: 40, paddingHorizontal: 20 },

  // Titre
  topSection: { flexDirection: "row", alignItems: "baseline", justifyContent: "center", marginBottom: 22 },
  titleLight: { fontFamily: FONT.black, fontSize: 36, color: "#05C4DC", letterSpacing: 1 },
  titleDark:  { fontFamily: FONT.black, fontSize: 36, color: "#ffffff",  letterSpacing: 1 },

  // Carte
  card: {
    backgroundColor: "#ffffff", borderRadius: 28, padding: 22,
    shadowColor: "#000", shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18, shadowRadius: 24, elevation: 12,
  },

  errorBox:  { backgroundColor: "#fff0f1", borderWidth: 1, borderColor: "#dc354444", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 14 },
  errorText: { fontFamily: FONT.regular, fontSize: 13, color: "#dc3545" },

  // Tabs dans la carte
  tabsInner: { flexDirection: "row", backgroundColor: C.bgMuted, borderRadius: 14, padding: 4, gap: 4, marginBottom: 20 },
  tab:          { flex: 1, paddingVertical: 11, borderRadius: 10, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  tabActive:    { backgroundColor: C.primary },
  tabText:      { fontFamily: FONT.black, fontSize: 13, color: C.muted },
  tabTextActive:{ color: "#fff" },

  // Champs
  row:       { flexDirection: "row", gap: 10 },
  fieldWrap: { marginBottom: 14 },
  fieldLabel: { fontFamily: FONT.bold, fontSize: 12, color: "#444", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.4 },
  inputRow:   { flexDirection: "row", alignItems: "center", backgroundColor: "#f6f9fb", borderWidth: 1.5, borderColor: "#e0edf2", borderRadius: 12, paddingHorizontal: 14 },
  inputIcon:  { marginRight: 10 },
  input:      { flex: 1, fontFamily: FONT.regular, fontSize: 14, color: "#222", paddingVertical: 13 },
  eyeBtn:     { paddingHorizontal: 4 },

  // Select
  selectBtn:            { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#f6f9fb", borderWidth: 1.5, borderColor: "#e0edf2", borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14 },
  selectBtnDisabled:    { opacity: 0.5 },
  selectBtnText:        { fontFamily: FONT.regular, fontSize: 14, color: "#222", flex: 1 },
  selectBtnPlaceholder: { color: "#aaa" },

  // Genre
  genderRow:        { flexDirection: "row", gap: 10 },
  genderBtn:        { flex: 1, paddingVertical: 13, borderRadius: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: "#f6f9fb", borderWidth: 1.5, borderColor: "#e0edf2" },
  genderBtnActive:  { backgroundColor: C.primary + "14", borderColor: C.primary },
  genderText:       { fontFamily: FONT.bold, fontSize: 14, color: "#aaa" },
  genderTextActive: { color: C.primary },

  // Diplôme
  diplomaBox:     { backgroundColor: "#f6f9fb", borderWidth: 2, borderColor: C.primary + "55", borderStyle: "dashed", borderRadius: 14, padding: 20, alignItems: "center" },
  diplomaBoxDone: { backgroundColor: C.successBg, borderColor: C.success },
  diplomaTitle:   { fontFamily: FONT.bold, fontSize: 13, marginBottom: 4 },
  diplomaSub:     { fontFamily: FONT.regular, fontSize: 11, color: "#aaa" },

  // CGU
  termsRow:      { flexDirection: "row", alignItems: "flex-start", gap: 10, backgroundColor: "#f6f9fb", borderRadius: 12, padding: 14, marginBottom: 20 },
  checkbox:      { width: 20, height: 20, borderRadius: 5, borderWidth: 1.5, borderColor: "#ddd", alignItems: "center", justifyContent: "center", marginTop: 1, flexShrink: 0 },
  checkboxActive:{ backgroundColor: C.primary, borderColor: C.primary },
  termsText:     { flex: 1, fontFamily: FONT.regular, fontSize: 12, color: "#555", lineHeight: 18 },
  termsLink:     { color: C.primary, fontFamily: FONT.bold },

  // Submit
  submitBtn:  { borderRadius: 14, overflow: "hidden", marginBottom: 20 },
  submitGrad: { paddingVertical: 15, alignItems: "center", justifyContent: "center" },
  submitText: { fontFamily: FONT.black, fontSize: 16, color: "#fff" },

  // Divider
  divider: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 16 },
  divLine: { flex: 1, height: 1, backgroundColor: "#e8e8e8" },
  divText: { fontFamily: FONT.regular, fontSize: 12, color: "#aaa" },

  // Social
  socialBtnFull: { flexDirection: "row", alignItems: "center", borderWidth: 1.5, borderColor: "#e0e0e0", borderRadius: 14, paddingVertical: 12, paddingHorizontal: 16, backgroundColor: "#fafafa", gap: 12 },
  socialCircle:  { width: 30, height: 30, borderRadius: 15, backgroundColor: "#f0f0f0", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  socialIcon:    { width: 22, height: 22 },
  socialBtnText: { fontFamily: FONT.bold, fontSize: 14, color: "#333", flex: 1, textAlign: "center" },

  // Bas
  bottomRow:  { flexDirection: "row", justifyContent: "center", marginTop: 18 },
  bottomText: { fontFamily: FONT.regular, fontSize: 13, color: "#888" },
  link:       { fontFamily: FONT.black, fontSize: 13, color: C.primary },
  screenTitle: { fontFamily: FONT.black, fontSize: 36, color: C.white, letterSpacing: 2, textAlign: 'center' },
});
