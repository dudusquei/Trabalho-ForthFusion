import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { colors, serif } from "../components/theme";

const PLANOS = [
  { nome: "Emagrecimento", cor: "#2cff2c", icon: require("../../assets/Emagrecer.png"), preco: "199,99" },
  { nome: "Ganhar Massa", cor: "#4a86e8", icon: require("../../assets/Ganha_massa.png"), preco: "174,99" },
  { nome: "Manuntenção", cor: "#f5c518", icon: require("../../assets/Manuntencao.png"), preco: "149,99" },
];

export default function Dietas() {
  return (
    <View style={{ paddingTop: 98 }}>
      <View style={s.hero}>
        <Text style={s.h1}>
          NUTRIÇÃO INTELIGENTE <Text style={s.blue}>RESULTADOS</Text> REAIS.
        </Text>
        <Image source={require("../../assets/Dieta_imagem.png")} style={s.heroImg} resizeMode="cover" />
      </View>

      <Text style={s.pageTitle}>NOSSOS PLANOS DE DIETA</Text>

      <View style={s.grid}>
        {PLANOS.map((p) => (
          <View key={p.nome} style={[s.card, { borderColor: p.cor }]}>
            <Image source={p.icon} style={s.icon} />
            <Text style={[s.name, { color: p.cor }]}>{p.nome}</Text>
            <Text style={s.price}>
              <Text style={{ color: p.cor }}>R$</Text> {p.preco}
            </Text>
            <Pressable style={[s.btn, { borderColor: p.cor }]}>
              <Text style={[s.btnText, { color: p.cor }]}>Ver plano</Text>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  hero: { flexDirection: "row", alignItems: "center", paddingLeft: 20 },
  h1: { flex: 1, color: "#fff", fontFamily: serif, fontSize: 27, lineHeight: 32 },
  blue: { color: colors.blueText },
  heroImg: { width: 200, height: 134 },
  pageTitle: { color: "#fff", fontFamily: serif, fontSize: 17, textAlign: "center", paddingTop: 36, paddingBottom: 22 },
  grid: { flexDirection: "row", gap: 14, paddingHorizontal: 28, paddingBottom: 18 },
  card: {
    flex: 1, minHeight: 205, backgroundColor: colors.card, borderWidth: 1,
    borderRadius: 20, paddingVertical: 10, paddingHorizontal: 6, alignItems: "center",
  },
  icon: { width: 42, height: 42 },
  name: { fontFamily: serif, fontSize: 14, textAlign: "center", marginTop: 14, minHeight: 36 },
  price: { color: "#fff", fontFamily: serif, fontSize: 13, marginTop: "auto", marginBottom: 12 },
  btn: { borderWidth: 1, borderRadius: 8, paddingVertical: 8, width: "100%", alignItems: "center" },
  btnText: { fontFamily: serif, fontSize: 14 },
});
