import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = () => {
  const handleGetStarted = () => {
    console.log('Botão pressionado - Começar agora!');
    // Navegação para a próxima tela aqui
  };

  const handleSignIn = () => {
    console.log('Botão pressionado - Entrar');
    // Navegação para tela de login aqui
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.gradientBackground}
      >
        <View style={styles.container}>
          
          {/* Logo/Ícone */}
          <View style={styles.logoContainer}>
            <Image
              source={require('../../assets/welcome-icon.png')} // Substitua pelo seu ícone
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          {/* Texto de boas-vindas */}
          <View style={styles.textContainer}>
            <Text style={styles.welcomeTitle}>
              Bem-vindo ao App!
            </Text>
            <Text style={styles.welcomeSubtitle}>
              Descubra uma nova experiência com recursos incríveis 
              e interface intuitiva para melhorar seu dia a dia.
            </Text>
          </View>

          {/* Imagem ilustrativa */}
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/welcome-illustration.png')} // Substitua pela sua imagem
              style={styles.illustration}
              resizeMode="contain"
            />
          </View>

          {/* Botões de ação */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleGetStarted}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>
                Começar agora
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleSignIn}
              activeOpacity={0.8}
            >
              <Text style={styles.secondaryButtonText}>
                Já tenho uma conta
              </Text>
            </TouchableOpacity>
          </View>

          {/* Rodapé */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Ao continuar, você concorda com nossos{'\n'}
              <Text style={styles.footerLink}>Termos de Serviço</Text> e{' '}
              <Text style={styles.footerLink}>Política de Privacidade</Text>
            </Text>
          </View>

        </View>
      </LinearGradient>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  gradientBackground: {
    flex: 1,
    minHeight: height,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },
  logo: {
    width: 80,
    height: 80,
    tintColor: '#fff',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 16,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  illustration: {
    width: width * 0.8,
    height: 200,
  },
  buttonsContainer: {
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: '#fff',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#667eea',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
  },
  footerLink: {
    color: '#fff',
    textDecorationLine: 'underline',
  },
});

export default WelcomeScreen;
