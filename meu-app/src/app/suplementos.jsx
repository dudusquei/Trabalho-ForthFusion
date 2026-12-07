import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, mono } from "../components/theme";

const ITEMS = [
  { nome: "WHEY", img: require("../../assets/Whey.png") },
  { nome: "CREATINA", img: require("../../assets/Creatina.png") },
  { nome: "VITAMINA", img: require("../../assets/Vitamina.png") },
];

const VerMais = ({ big, onPress }) => (
  <Pressable onPress={onPress} style={[s.btn, big && s.btnBig]}>
    <Text style={s.btnText}>Ver mais</Text>
  </Pressable>
);

export default function Suplementos() {
  return (
    <View style={s.wrap}>
      <Text style={[s.title, { marginTop: 8 }]}>PROMOÇÃO DE 3 WHEY</Text>
      <Image source={require("../../assets/Whey_triplo.png")} style={s.hero} resizeMode="cover" />
      <VerMais big />

      <View style={s.grid}>
        {ITEMS.map((i) => (
          <View key={i.nome} style={s.item}>
            <Text style={s.title}>{i.nome}</Text>
            <Image source={i.img} style={s.img} resizeMode="cover" />
            <VerMais />
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: "#1b1b1b", marginTop: 4, paddingHorizontal: 16, paddingBottom: 24, alignItems: "center" },
  title: { color: "#fff", fontFamily: mono, fontSize: 15, letterSpacing: 1, textAlign: "center", marginBottom: 8 },
  hero: { width: 275, height: 182, marginBottom: 12 },
  btn: { backgroundColor: colors.blue, borderWidth: 1, borderColor: "#2c5db0", paddingVertical: 10, width: 92, alignItems: "center" },
  btnBig: { width: 170, paddingVertical: 12 },
  btnText: { color: "#000", fontSize: 16 },
  grid: { flexDirection: "row", justifyContent: "space-between", width: "100%", marginTop: 26 },
  item: { alignItems: "center", gap: 10 },
  img: { width: 105, height: 105 },
});
