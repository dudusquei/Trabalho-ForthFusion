import { useState } from "react";
import { View, Text, TextInput, Pressable, ImageBackground, StyleSheet } from "react-native";
import { colors, serif } from "../components/theme";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const entrar = () => {
    // TODO: ligar ao seu back-end de autenticação
    console.log("login", user);
  };

  return (
    <ImageBackground source={require("../../assets/login_bg.png")} style={s.bg} resizeMode="cover">
      <View style={s.overlay}>
        <View style={s.card}>
          <Text style={s.title}>Entrar</Text>
          <Text style={s.sub}>Bem-vindo de volta, faça seu login para continuar.</Text>

          <Text style={s.label}>Usuário</Text>
          <TextInput style={s.input} value={user} onChangeText={setUser} autoCapitalize="none" />

          <Text style={s.label}>Senha</Text>
          <TextInput style={s.input} value={pass} onChangeText={setPass} secureTextEntry />

          <Pressable style={s.btn} onPress={entrar}>
            <Text style={s.btnText}>Entrar</Text>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

const s = StyleSheet.create({
  bg: { flex: 1, minHeight: 520 },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,.45)", alignItems: "center", justifyContent: "center", padding: 20 },
  card: {
    width: 250, backgroundColor: "rgba(20,20,20,.95)", borderWidth: 1,
    borderColor: colors.blue, borderRadius: 20, padding: 28,
  },
  title: { color: "#fff", fontFamily: serif, fontSize: 28, marginBottom: 6 },
  sub: { color: "#fff", fontFamily: serif, fontSize: 11, marginBottom: 30 },
  label: { color: "#fff", fontFamily: serif, fontSize: 15, marginBottom: 6 },
  input: {
    backgroundColor: "#1f1f1f", borderWidth: 1, borderColor: colors.blue,
    borderRadius: 8, height: 38, color: "#fff", paddingHorizontal: 10, marginBottom: 20,
  },
  btn: { backgroundColor: "#5cff3b", borderRadius: 10, paddingVertical: 14, alignItems: "center", marginTop: 6 },
  btnText: { color: "#000", fontFamily: serif, fontSize: 20 },
});
