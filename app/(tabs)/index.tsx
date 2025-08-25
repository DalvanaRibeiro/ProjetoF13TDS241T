// Importa React e o hook useState para controlar estados (email e senha digitados)
import React, { useState } from "react";
// Importa componentes básicos do React Native
import {
  ImageBackground, // Permite usar uma imagem como plano de fundo
  StyleSheet,      // Define estilos
  Text,            // Exibe textos
  View,            // Container de layout
  Image            // Para exibir a logo
} from "react-native";
// Importa navegação do Expo Router
import { Link, useRouter } from "expo-router";
// Importa componentes customizados (inputs e botões que você criou)
import FormInput from "../../components/FormInputTD241T";
import PrimaryButton from "../../components/PrimaryButtonTDS241T";

// 🔹 Tela de Login
export default function LoginScreen(): React.ReactElement {
  // Estados controlando os valores dos inputs
  const [email, setEmail] = useState(""); // Estado do campo email
  const [senha, setSenha] = useState(""); // Estado do campo senha
  const router = useRouter();             // Hook para navegação

  // Função executada ao clicar no botão "Entrar"
  function handleLogin() {
    // Se email ou senha estiverem vazios, mostra alerta
    if (!email || !senha) {
      alert("Preencha e-mail e senha.");
      return;
    }
    // Aqui, em app real, entraria a autenticação (ex.: Firebase)
    router.push("/homeTDS241T"); // Se ok, vai para tela Home
  }

  return (
    // Imagem de fundo da tela
    <ImageBackground
      source={require("../../assets/images/bg-society.png")} // Caminho da imagem
      resizeMode="cover"   // Faz a imagem ocupar toda a tela
      style={styles.bg}    // Aplica estilo base
      imageStyle={{ left: -280 }} // 👈 Desloca a imagem 280px para esquerda
    >
      {/* Camada escura em cima da imagem para aumentar contraste */}
      <View style={styles.overlay} />

      {/* Conteúdo central da tela */}
      <View style={styles.container}>
        {/* Logo do app */}
        <Image
          source={require("../../assets/images/logoF13.png")}
          style={styles.logoImg}
          resizeMode="contain" // Mantém proporção da imagem
        />

        {/* Título abaixo da logo */}
        <Text style={styles.title}>Bem-Vindo</Text>

        {/* Campo de entrada: email */}
        <FormInput
          label="Email"
          placeholder="seu@email.com"
          keyboardType="email-address" // Teclado adaptado para email
          autoCapitalize="none"        // Não coloca maiúscula automática
          value={email}
          onChangeText={setEmail}      // Atualiza estado ao digitar
        />

        {/* Campo de entrada: senha */}
        <FormInput
          label="Senha"
          placeholder="••••••••"
          secureTextEntry              // Oculta caracteres digitados
          value={senha}
          onChangeText={setSenha}      // Atualiza estado ao digitar
        />

        {/* Botão de login */}
        <PrimaryButton
          title="Entrar"
          onPress={handleLogin}
          variant="yellow" // Amarelo (destaque)
          style={styles.btnPrimary}
        />

        {/* Texto "ou" separando login/cadastro */}
        <Text style={styles.ou}>ou</Text>

        {/* Botão para ir até a tela de cadastro */}
        <Link href="/registerTDS241T" asChild>
          <PrimaryButton
            title="Cadastrar-se"
            variant="dark" // Botão escuro
            style={styles.btnSecondary}
          />
        </Link>
      </View>
    </ImageBackground>
  );
}

// 🔹 Estilos
const styles = StyleSheet.create({
  // Faz o background ocupar toda a tela
  bg: { flex: 1, justifyContent: "center" },

  // Overlay escuro sobre a imagem de fundo
  overlay: {
    ...StyleSheet.absoluteFillObject,       // Preenche a tela inteira
    backgroundColor: "rgba(0,0,0,0.45)"     // Fundo preto translúcido
  },

  // Container dos elementos centrais
  container: {
    padding: 24,       // Espaço interno
    gap: 14,           // Espaçamento entre os elementos
    alignItems: "center" // Centraliza horizontalmente
  },

  // Estilo da logo
  logoImg: {
    width: 230,   // Largura fixa
    height: 230,  // Altura fixa
    marginBottom: 12
  },

  // Estilo do título "Bem-Vindo"
  title: {
    color: "#fff",       // Branco
    fontWeight: "800",   // Bem negrito
    fontSize: 22,
    marginBottom: 9
  },

  // Estilo do texto "ou"
  ou: {
    textAlign: "center",
    marginVertical: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#e6eef5"     // Azul claro
  },

  // Estilo adicional do botão principal (Entrar)
  btnPrimary: {
    marginTop: 10,
    width: "100%",          // Ocupa toda a largura
    shadowColor: "#000",    // Sombra preta
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 4,           // Sombra no Android
  },

  // Estilo adicional do botão secundário (Cadastrar)
  btnSecondary: {
    width: "100%",          // Ocupa toda a largura
    backgroundColor: "#102a43", // Azul escuro
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 4,
  }
});
