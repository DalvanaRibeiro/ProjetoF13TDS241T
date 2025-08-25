// Importa React e hooks (useMemo e useState) para estados e valores memorizados
import React, { useMemo, useState } from "react";
// Importa componentes do React Native para UI
import { ImageBackground, StyleSheet, View, Text, Pressable, FlatList } from "react-native";
// Importa o hook useRouter do Expo Router para navegação
import { useRouter } from "expo-router";
// Importa componentes criados anteriormente (cabeçalho e botão principal)
import HeaderBar from "../../components/HeaderBarTDS241T";
import PrimaryButton from "../../components/PrimaryButtonTDS241T";

// 🔹 Componente auxiliar: representa cada opção de horário/data
function TimeSlot({
  label,         // Texto exibido (ex: "Hoje", "19:00")
  selected,      // Indica se está selecionado
  onPress        // Função ao clicar
}: { label: string; selected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.slot, selected && styles.slotSelected]} // Aplica estilo extra se estiver selecionado
    >
      <Text style={[styles.slotText, selected && styles.slotTextSelected]}>
        {label}
      </Text>
    </Pressable>
  );
}

// 🔹 Tela principal (HomeScreen)
export default function HomeScreen(): React.ReactElement {
  const router = useRouter(); // Hook para navegar entre telas
  const [search, setSearch] = useState(""); // Estado do campo de busca
  const [tab, setTab] = useState<"data" | "horarios">("data"); // Aba ativa (Data ou Horários)
  const [selectedDate, setSelectedDate] = useState<string | null>(null); // Data escolhida
  const [selectedTime, setSelectedTime] = useState<string | null>(null); // Horário escolhido

  // 🔹 Datas e horários fictícios apenas para exibição
  const days = useMemo(() => ["Hoje", "Amanhã", "Sábado", "Domingo", "Segunda"], []);
  const times = useMemo(() => ["18:00", "19:00", "20:00", "21:00", "22:00"], []);

  // Função para confirmar agendamento
  function agendar() {
    if (!selectedDate || !selectedTime) {
      alert("Escolha uma data e um horário."); // Se não tiver escolhido, mostra alerta
      return;
    }
    alert(`Jogo agendado para ${selectedDate} às ${selectedTime}.\n(Exemplo sem backend)`); // Exemplo sem integração
  }

  return (
    // Fundo com imagem
    <ImageBackground
      source={require("../../assets/images/bg-society.png")}
      resizeMode="cover"
      style={styles.bg}
    >
      {/* Camada escura transparente por cima da imagem */}
      <View style={styles.overlay} />

      {/* Cabeçalho com barra de busca */}
      <HeaderBar value={search} onChangeText={setSearch} />

      <View style={styles.content}>
        {/* Título principal */}
        <Text style={styles.h1}>
          NOS CONVOQUE{"\n"}E MARQUE SEU JOGO
        </Text>

        {/* Abas: Data / Horários */}
        <View style={styles.tabs}>
          {/* Botão da aba Data */}
          <Pressable
            onPress={() => setTab("data")}
            style={[styles.tabBtn, tab === "data" && styles.tabActive]}
          >
            <Text style={[styles.tabText, tab === "data" && styles.tabTextActive]}>
              Data
            </Text>
          </Pressable>

          {/* Botão da aba Horários */}
          <Pressable
            onPress={() => setTab("horarios")}
            style={[styles.tabBtn, tab === "horarios" && styles.tabActive]}
          >
            <Text style={[styles.tabText, tab === "horarios" && styles.tabTextActive]}>
              Horários
            </Text>
          </Pressable>
        </View>

        {/* Cartão branco translúcido que contém lista horizontal */}
        <View style={styles.card}>
          {tab === "data" ? (
            // Lista de datas
            <FlatList
              horizontal
              data={days}
              keyExtractor={(d) => d} // usa o texto como chave
              contentContainerStyle={{ gap: 10 }}
              renderItem={({ item }) => (
                <TimeSlot
                  label={item}
                  selected={selectedDate === item}
                  onPress={() => setSelectedDate(item)}
                />
              )}
              showsHorizontalScrollIndicator={false}
            />
          ) : (
            // Lista de horários
            <FlatList
              horizontal
              data={times}
              keyExtractor={(t) => t}
              contentContainerStyle={{ gap: 10 }}
              renderItem={({ item }) => (
                <TimeSlot
                  label={item}
                  selected={selectedTime === item}
                  onPress={() => setSelectedTime(item)}
                />
              )}
              showsHorizontalScrollIndicator={false}
            />
          )}
        </View>

        {/* Botão principal para agendar */}
        <PrimaryButton
          title="AGENDAR"
          variant="green"
          onPress={agendar}
          style={{ marginTop: 14 }}
        />

        {/* Botão simples de sair (volta para /) */}
        <Pressable onPress={() => router.replace("/")}>
          <Text style={{ color: "#ffffff", marginTop: 18, textAlign: "center" }}>
            Sair
          </Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

// 🔹 Estilos da tela
const styles = StyleSheet.create({
  bg: { flex: 1 }, // Faz a imagem ocupar toda a tela
  overlay: {
    ...StyleSheet.absoluteFillObject,       // Preenche toda a tela
    backgroundColor: "rgba(0,0,0,0.45)"     // Fundo preto translúcido
  },
  content: { padding: 16, gap: 10 },        // Espaçamento interno
  h1: {
    color: "#ffffff",                       // Texto branco
    fontSize: 20,                           // Fonte grande
    fontWeight: "900",                      // Bem negrito
    letterSpacing: 0.6,                     // Espaçamento entre letras
    marginTop: 6,
    marginBottom: 8
  },
  tabs: {
    flexDirection: "row",                   // Abas lado a lado
    gap: 10,
    alignItems: "center"
  },
  tabBtn: {
    backgroundColor: "rgba(255,255,255,0.9)", // Fundo branco translúcido
    paddingHorizontal: 16,
    height: 38,
    borderRadius: 999,                        // Estilo pílula
    justifyContent: "center"
  },
  tabActive: { backgroundColor: "#102a43" },  // Aba ativa azul escura
  tabText: { color: "#102a43", fontWeight: "700" }, // Texto normal
  tabTextActive: { color: "#ffffff" },             // Texto ativo (branco)
  card: {
    marginTop: 6,
    backgroundColor: "rgba(255,255,255,0.9)", // Fundo branco translúcido
    padding: 12,
    borderRadius: 14
  },
  slot: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 999,                         // Estilo pílula
    justifyContent: "center",
    backgroundColor: "rgba(16,42,67,0.1)"      // Azul bem claro
  },
  slotSelected: { backgroundColor: "#2ecc71" }, // Verde quando selecionado
  slotText: { color: "#102a43", fontWeight: "700" }, // Texto padrão
  slotTextSelected: { color: "#0f2f3b" }            // Texto quando selecionado
});
