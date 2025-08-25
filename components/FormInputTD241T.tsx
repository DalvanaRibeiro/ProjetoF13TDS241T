// Importa a biblioteca React para poder usar JSX e tipos
import React from "react"; // Usamos JSX e tipos do React

// Importa componentes e tipos do React Native
import {
  TextInput,       // Campo de entrada de texto
  StyleSheet,      // Estilização
  View,            // Container para organizar os elementos
  Text,            // Texto simples (para o rótulo/label)
  TextInputProps,  // Tipagem padrão de propriedades do TextInput
  StyleProp,       // Tipo genérico para receber estilos
  ViewStyle,       // Tipo de estilo para Views
  TextStyle,       // Tipo de estilo para Textos
} from "react-native"; // Importa tipos corretos para ViewStyle e TextStyle

// 🔹 Tipagem das props do componente personalizado FormInputTD241T
// - label: texto opcional que aparece acima do input
// - wrapperStyle: permite passar estilos personalizados para a View externa
// - inputStyle: permite passar estilos personalizados para o TextInput
// - ...props: todas as outras props do TextInput (value, onChangeText, etc.)
type Props = TextInputProps & {
  label?: string;                  // Texto acima do campo (opcional)
  wrapperStyle?: StyleProp<ViewStyle>; // Estilo da View externa
  inputStyle?: StyleProp<TextStyle>;   // Estilo do TextInput
};

// 🔹 Componente principal
export default function FormInputTD241T({
  label,          // Texto acima do input
  wrapperStyle,   // Estilo extra para a View externa
  inputStyle,     // Estilo extra para o TextInput
  ...props        // Outras propriedades padrão do TextInput
}: Props) {
  return (
    // View externa que envolve rótulo e campo de texto
    <View style={[styles.wrapper, wrapperStyle]}>
      {/* Renderiza o rótulo (label) apenas se ele for passado */}
      {label ? <Text style={styles.label}>{label}</Text> : null}

      {/* Campo de texto configurável */}
      <TextInput
        // Define a cor do placeholder (texto de dica)
        placeholderTextColor="#607d8b"
        // Aplica estilo base do input + estilo extra vindo por props
        style={[styles.input, inputStyle]}
        // Espalha todas as outras props (value, onChangeText, secureTextEntry, etc.)
        {...props}
      />
    </View>
  );
}

// 🔹 Estilos base do componente
const styles = StyleSheet.create({
  // View externa que envolve label + input
  wrapper: { 
    width: "100%",     // Largura total
    marginBottom: 12   // Espaço abaixo do campo
  },

  // Estilo do rótulo (label)
  label: { 
    color: "#ffffff",  // Texto branco
    marginBottom: 6,   // Espaço entre o label e o campo
    fontWeight: "600"  // Negrito intermediário
  },

  // Estilo base do campo de texto
  input: {
    height: 44,                           // Altura fixa
    paddingHorizontal: 14,                // Espaçamento interno lateral
    borderRadius: 12,                     // Bordas arredondadas
    backgroundColor: "rgba(255,255,255,0.92)", // Fundo branco translúcido
    color: "#102a43",                     // Cor do texto digitado
  },
});
