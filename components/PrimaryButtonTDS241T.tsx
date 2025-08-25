// Importa a biblioteca React
import React from "react";
// Importa componentes do React Native
import { Pressable, Text, StyleSheet, ViewStyle } from "react-native";

/**
 * 🔹 Componente de Botão principal (PrimaryButton).
 * - Suporta acessibilidade (role + label).
 * - Dá feedback visual (opacidade ao pressionar).
 * - Possui variantes de cor ("yellow", "green" e "dark").
 */

// Tipagem das propriedades aceitas pelo botão
type Props = {
  title: string;              // Texto exibido dentro do botão
  onPress?: () => void;       // Função chamada ao clicar
  style?: ViewStyle;          // Estilo adicional que pode ser passado
  variant?: "yellow" | "green" | "dark"; // Variante de cor
};

// 🔹 Componente Principal
export default function PrimaryButton({
  title,       // Texto no botão
  onPress,     // Função ao clicar
  style,       // Estilo adicional recebido via props
  variant = "yellow" // Cor padrão (se não for passada, usa "yellow")
}: Props) {
  // Escolhe a cor do botão de acordo com a variante recebida
  const background =
    variant === "green" ? "#2ecc71"   // Verde
    : variant === "dark" ? "#102a43"  // Azul bem escuro
    : "#FFCC00";                      // Amarelo (padrão)

  return (
    <Pressable
      onPress={onPress} // Função chamada ao pressionar
      // O style recebe um callback para aplicar efeito quando o botão é pressionado
      style={({ pressed }) => [
        styles.btn,                           // Estilo base
        { backgroundColor: background,        // Cor definida acima
          opacity: pressed ? 0.8 : 1 },       // Reduz opacidade ao pressionar
        style                                 // Permite sobrescrever estilos
      ]}
      accessibilityRole="button"              // Indica que é um botão (acessibilidade)
      accessibilityLabel={title}              // O leitor de tela anuncia o título
    >
      {/* Texto exibido dentro do botão */}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

// 🔹 Estilos base do botão
const styles = StyleSheet.create({
  btn: {
    height: 46,              // Altura fixa do botão
    borderRadius: 999,       // Borda arredondada (formato de pílula)
    alignItems: "center",    // Centraliza texto horizontalmente
    justifyContent: "center",// Centraliza texto verticalmente
    elevation: 1             // Leve sombra (apenas Android)
  },
  text: { 
    color: "#69afc8ff",      // Cor do texto
    fontWeight: "800",       // Texto bem negrito
    letterSpacing: 0.4       // Espaçamento entre letras
  }
});
