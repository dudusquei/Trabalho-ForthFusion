import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, serif } from "../components/theme";

const PLANOS = [
  { nivel: "Iniciante", cor: "#7dff6a", img: require("../../assets/Iniciante.png"), preco: "29,90" },
  { nivel: "Intermediário", cor: "#ffd84d", img: require("../../assets/Intermediario.png"), preco: "34,90" },
  { nivel: "Avançado", cor: "#ff6b6b", img: require("../../assets/Avancado.png"), preco: "39,90" },
];

export default function Treinos() {
  return (
    <View>
      <Text style={s.pageTitle}>PLANILHAS DE TREINO</Text>

      <View style={s.hero}>
        <Text style={s.h1}>
          TREINE COM <Text style={s.blue}>ESTRATÉGIA</Text>. EVOLUA SEMPRE
        </Text>
        <Image source={require("../../assets/Treino_image.png")} style={s.heroImg} resizeMode="contain" />
      </View>

      <View style={s.grid}>
        {PLANOS.map((p) => (
          <View key={p.nivel} style={s.plan}>
            <View style={[s.tag, { backgroundColor: p.cor }]}>
              <Text style={s.tagText}>{p.nivel}</Text>
            </View>
            <Image source={p.img} style={s.img} resizeMode="cover" />
            <Text style={s.price}>
              <Text style={s.blue}>R$</Text> {p.preco}
            </Text>
            <Pressable style={s.btn}>
              <Text style={s.btnText}>Ver mais</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  pageTitle: { color: "#fff", fontFamily: serif, fontSize: 16, textAlign: "center", paddingTop: 28, paddingBottom: 10 },
  hero: { flexDirection: "row", alignItems: "center", paddingHorizontal: 20 },
  h1: { flex: 1, color: "#fff", fontFamily: serif, fontSize: 29, lineHeight: 34 },
  blue: { color: colors.blueText },
  heroImg: { width: 180, height: 200 },
  grid: { flexDirection: "row", gap: 8, paddingHorizontal: 14, paddingTop: 26, paddingBottom: 30 },
  plan: { flex: 1, alignItems: "center" },
  // ALTERADO: etiquetas Iniciante / Intermediário / Avançado maiores
  tag: { position: "absolute", top: 0, right: 0, zIndex: 1, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  tagText: { color: "#222", fontSize: 14, fontWeight: "600" },
  img: { width: "100%", aspectRatio: 0.8 },
  price: { color: "#fff", fontFamily: serif, fontSize: 15, marginTop: 12, marginBottom: 14 },
  btn: { backgroundColor: colors.blue, borderWidth: 1, borderColor: "#2c5db0", paddingVertical: 10, width: 90, alignItems: "center" },
  btnText: { color: "#000", fontFamily: serif, fontSize: 16 },
});
