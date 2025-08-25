// Importa a biblioteca React, necessária para criar componentes
import React from "react";
// Importa componentes do React Native: View (container), TextInput (campo de texto),
// StyleSheet (estilização) e Text (texto simples)
import { View, TextInput, StyleSheet, Text } from "react-native";

/**
 * Este componente é a barra superior (HeaderBar) do aplicativo.
 * - Possui um campo de busca (TextInput).
 * - Exibe o "logo" (texto F13).
 * - Mostra um link visual de "Login / Cadastrar".
 * Ele será usado, por exemplo, na tela Home para destacar o topo do app.
 */
export default function HeaderBar({
  value,          // Valor atual do campo de busca (texto digitado)
  onChangeText    // Função chamada sempre que o texto no campo mudar
}: {
  value: string;                       // O tipo do valor é string
  onChangeText: (t: string) => void;   // O tipo da função recebe uma string e não retorna nada
}) {
  return (
    // Container principal que organiza os elementos em linha (row)
    <View style={styles.container}>
      {/* Texto que funciona como logo do app */}
      <Text style={styles.logo}>F13</Text>

      {/* Campo de entrada de texto para pesquisa */}
      <TextInput
        value={value}                       // Define o valor do campo com a prop recebida
        onChangeText={onChangeText}         // Chama a função quando o texto muda
        placeholder="Pesquisar"             // Texto de exemplo dentro do campo
        placeholderTextColor="#9fb3c8"      // Cor do placeholder
        style={styles.search}               // Estilo aplicado
      />

      {/* Texto representando o link de Login/Cadastro (aqui é apenas visual) */}
      <Text style={styles.link}>Login / Cadastrar</Text>
    </View>
  );
}

// Definição de estilos com StyleSheet para organizar a aparência visual
const styles = StyleSheet.create({
  container: {
    paddingTop: 16,            // Espaçamento interno no topo
    paddingHorizontal: 16,     // Espaçamento interno nas laterais
    paddingBottom: 10,         // Espaçamento interno na parte inferior
    flexDirection: "row",      // Organiza os itens na horizontal
    gap: 10,                   // Espaço entre os elementos
    alignItems: "center"       // Alinha verticalmente os itens ao centro
  },
  logo: { 
    color: "#FFCC00",          // Cor amarela do texto "F13"
    fontSize: 24,              // Tamanho da fonte maior
    fontWeight: "900"          // Peso da fonte bem forte (negrito)
  },
  search: {
    flex: 1,                   // Ocupa todo o espaço disponível
    height: 40,                // Altura fixa do campo
    borderRadius: 999,         // Bordas arredondadas (pílula)
    paddingHorizontal: 14,     // Espaço interno nas laterais
    backgroundColor: "rgba(255,255,255,0.9)", // Fundo branco translúcido
    color: "#102a43"           // Cor do texto digitado
  },
  link: { 
    color: "#ffffff",          // Texto branco para contraste
    fontWeight: "600"          // Negrito moderado
  }
});
