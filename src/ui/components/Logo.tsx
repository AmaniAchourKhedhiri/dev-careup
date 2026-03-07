import React from "react";
import { Image, ImageSourcePropType, StyleSheet, View } from "react-native";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LogoProps {
  size?: number;               // hauteur du logo (largeur calculée auto)
  light?: boolean;             // true = version blanche (sur fond sombre)
  style?: object;
  source?: ImageSourcePropType; // override si besoin
}

// ─── Assets ──────────────────────────────────────────────────────────────────

const LOGO_DARK  = require("../../../../assets/logo/logo-2.png") // logo couleur (fond clair)
const LOGO_LIGHT = require("../../../../assets/logo/logo-2.png")  // remplace par logo blanc si tu en as un

// ─── Composant ───────────────────────────────────────────────────────────────

export default function Logo({ size = 36, light = false, style, source }: LogoProps) {
  const imgSource = source ?? (light ? LOGO_LIGHT : LOGO_DARK);

  // ratio largeur/hauteur — ajuste selon ton image (ex: 3.2 pour un logo horizontal)
  const width = size * 3.2;

  return (
    <View style={[{ height: size, width }, style]}>
      <Image
        source={imgSource}
        style={{ height: size, width, resizeMode: "contain" }}
      />
    </View>
  );
}
