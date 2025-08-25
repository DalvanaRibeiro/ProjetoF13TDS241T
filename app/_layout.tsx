// Arquivo responsável por "envolver" todas as telas e habilitar a navegação
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";

export default function Layout() {
  return (
    <View style={{ flex: 1, backgroundColor: "#0f2f3b" /* cor de fundo base */ }}>
      {/* Stack define a pilha de telas (Login, Cadastro, Home) */}
      <Stack
        screenOptions={{
          headerShown: false, // ocultamos o header nativo para criar um custom
          animation: "slide_from_right",
          contentStyle: { backgroundColor: "transparent" }
        }}
      />
      <StatusBar style="light" />
    </View>
  );
}
