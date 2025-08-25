// Importa React e o hook useState para manipular estados
import React, { useState } from "react";
// Importa componentes básicos do React Native
import { ImageBackground, StyleSheet, Text, View } from "react-native";
// Importa navegação e links do Expo Router
import { Link, useRouter } from "expo-router";
// Importa o campo de formulário reutilizável (com label)
import FormInput from "../../components/FormInputTD241T";
// Importa o botão principal customizado
import PrimaryButton from "../../components/PrimaryButtonTDS241T";

// 🔹 Tela de Cadastro (RegisterScreen)
export default function RegisterScreen(): React.ReactElement {
  // Estados controlando os campos do formulário
  const [nome, setNome] = useState("");       // Nome completo
  const [idade, setIdade] = useState<string>(""); // Idade (string pois vem de um input)
  const [email, setEmail] = useState("");     // Email
  const [senha, setSenha] = useState("");     // Senha
  const router = useRouter();                 // Hook de navegação

  // Função chamada ao clicar em "Cadastrar"
  function handleRegister() {
    // Validação simples: impede campos vazios
    if (!nome || !idade || !email || !senha) {
      alert("Preencha todos os campos.");
      return;
    }
    // Aqui seria feita a integração real com Firebase Auth/Firestore
    alert("Cadastro realizado! Faça login.");
    router.replace("/"); // Redireciona para tela de Login
  }

  return (
    // Imagem de fundo da tela
    <ImageBackground
      source={require("../../assets/images/bg-society.png")}
      resizeMode="cover"
      style={styles.bg}
    >
      {/* Overlay escuro para dar contraste sobre a imagem */}
      <View style={styles.overlay} />

      {/* Conteúdo principal da tela */}
      <View style={styles.container}>
        {/* Logo e título */}
        <Text style={styles.logo}>F13 Society</Text>
        <Text style={styles.title}>Cadastre-se</Text>

        {/* Campos do formulário */}
        <FormInput
          label="Nome Completo"
          placeholder="Seu nome"
          value={nome}
          onChangeText={setNome}
        />
        <FormInput
          label="Idade"
          placeholder="Ex.: 18"
          keyboardType="numeric" // Teclado numérico
          value={idade}
          onChangeText={setIdade}
        />
        <FormInput
          label="Email"
          placeholder="seu@email.com"
          keyboardType="email-address" // Teclado de e-mail
          autoCapitalize="none"        // Não coloca maiúscula automática
          value={email}
          onChangeText={setEmail}
        />
        <FormInput
          label="Senha"
          placeholder="•••••••"
          secureTextEntry              // Esconde caracteres
          value={senha}
          onChangeText={setSenha}
        />

        {/* Botão para enviar cadastro */}
        <PrimaryButton
          title="Cadastrar"
          onPress={handleRegister}
          style={{ marginTop: 10 }}
        />

        {/* Link para quem já tem conta */}
        <View style={{ alignItems: "center", marginTop: 14 }}>
          <Text style={{ color: "#fff", marginBottom: 6 }}>
            Já possui uma conta?
          </Text>
          <Link href="/" style={{ color: "#FFCC00", fontWeight: "800" }}>
            Login
          </Link>
        </View>
      </View>
    </ImageBackground>
  );
}

// 🔹 Estilos
const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: "center" // Centraliza conteúdo verticalmente
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,       // Preenche toda a tela
    backgroundColor: "rgba(0,0,0,0.45)"     // Fundo preto translúcido
  },
  container: { padding: 24 },                // Espaçamento interno
  logo: {
    color: "#FFCC00",                        // Amarelo
    fontWeight: "900",                       // Bem negrito
    fontSize: 28,
    marginBottom: 8
  },
  title: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 20,
    marginBottom: 12
  }
});
