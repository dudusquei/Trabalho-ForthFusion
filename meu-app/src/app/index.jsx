import { View, Text, Image, TextInput, StyleSheet } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { colors, mono } from "../components/theme";

export default function Home() {
  return (
    <View>
      <View style={s.searchWrap}>
        <View style={s.search}>
          <Svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth={2.6} strokeLinecap="round">
            <Circle cx="10.5" cy="10.5" r="7" />
            <Path d="M16 16l5 5" />
          </Svg>
          <TextInput placeholder="Procurar" placeholderTextColor="#fff" style={s.input} />
        </View>
      </View>

      <View style={s.promo}>
        <Text style={s.promoText}>LEVE ATÉ 3 POTES DE WHEY</Text>
        <Image source={require("../../assets/Whey_triplo.png")} style={s.promoImg} resizeMode="cover" />
        <Text style={s.promoText}>POR APENAS R$299,99</Text>
      </View>

      <View style={s.strip}>
        <Text style={s.stripText}>PROMOÇÕES DE ATÉ 60%</Text>
      </View>

      <Image source={require("../../assets/home_hero.png")} style={s.hero} resizeMode="cover" />
    </View>
  );
}

const s = StyleSheet.create({
  searchWrap: { backgroundColor: "#fff", paddingTop: 40, paddingBottom: 18, paddingHorizontal: 50 },
  search: {
    backgroundColor: colors.blue, borderRadius: 30, height: 38,
    flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 14,
  },
  input: { flex: 1, color: "#fff", fontSize: 15 },
  promo: {
    backgroundColor: "#1b1b1b", height: 122, flexDirection: "row",
    alignItems: "center", paddingHorizontal: 6,
  },
  promoText: { flex: 1, color: "#fff", fontFamily: mono, fontWeight: "700", fontSize: 17, textAlign: "center" },
  promoImg: { flex: 1.6, height: 122 },
  strip: { backgroundColor: colors.blue, padding: 10, alignItems: "center" },
  stripText: { color: "#fff", fontSize: 13 },
  hero: { width: "100%", height: 255 },
});
