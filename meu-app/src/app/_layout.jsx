import { View, ScrollView, StatusBar } from "react-native";
import { Slot } from "expo-router";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header, Footer } from "../components/Shell";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1, backgroundColor: "#1a1a1a" }}>
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <Header />
          <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            <Slot />
          </ScrollView>
          <Footer />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
