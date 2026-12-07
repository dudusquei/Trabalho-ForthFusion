import { View, Text, Image, Pressable, StyleSheet, Linking } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { useRouter, usePathname } from "expo-router";
import { colors, mono } from "./theme";

const NAV = [
  { label: "Suplementos", href: "/suplementos" },
  { label: "Treinos", href: "/treinos" },
  { label: "Dietas", href: "/dietas" },
];

function UserIcon() {
  return (
    <Svg width={40} height={40} viewBox="0 0 48 48">
      <Circle cx="24" cy="24" r="24" fill="#e8f0fb" />
      <Circle cx="24" cy="18" r="8" fill="#3d8bd6" />
      <Path d="M8 40c2-9 9-13 16-13s14 4 16 13a24 24 0 0 1-32 0z" fill="#3d8bd6" />
    </Svg>
  );
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  return (
    <View style={s.header}>
      <Pressable onPress={() => router.push("/")}>
        <Image source={require("../../assets/logo.png")} style={s.logo} resizeMode="contain" />
      </Pressable>
      <View style={s.nav}>
        {NAV.map((n) => (
          <Pressable
            key={n.href}
            onPress={() => router.push(n.href)}
            style={[s.navBtn, pathname === n.href && { opacity: 0.8 }]}
          >
            <Text style={s.navText}>{n.label}</Text>
          </Pressable>
        ))}
      </View>
      <Pressable onPress={() => router.push("/login")}>
        <UserIcon />
      </Pressable>
    </View>
  );
}

export function Footer() {
  const icon = { fill: "none", stroke: "#fff", strokeWidth: 2 };
  return (
    <View style={s.footer}>
      <Pressable onPress={() => Linking.openURL("https://wa.me/")}>
        <Svg width={24} height={24} viewBox="0 0 24 24">
          <Path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5z" {...icon} />
          <Path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="#fff" />
        </Svg>
      </Pressable>
      <Pressable onPress={() => Linking.openURL("https://instagram.com/")}>
        <Svg width={24} height={24} viewBox="0 0 24 24">
          <Path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5z" {...icon} />
          <Circle cx="12" cy="12" r="4" {...icon} />
          <Circle cx="17.5" cy="6.5" r="1" fill="#fff" />
        </Svg>
      </Pressable>
    </View>
  );
}

const s = StyleSheet.create({
  header: {
    backgroundColor: colors.header,
    height: 72,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  logo: { height: 52, width: 62 },
  nav: { flexDirection: "row", gap: 4 },
  navBtn: {
    backgroundColor: colors.blue,
    borderWidth: 1,
    borderColor: "#1d3f7a",
    paddingVertical: 8,
    paddingHorizontal: 7,
    minWidth: 70,
    alignItems: "center",
  },
  // ALTERADO: botões do cabeçalho (Suplementos / Treinos / Dietas) maiores
  navText: { fontFamily: mono, fontWeight: "700", fontSize: 11, color: "#000" },
  footer: {
    backgroundColor: colors.blue,
    height: 52,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 22,
    paddingHorizontal: 24,
  },
});
