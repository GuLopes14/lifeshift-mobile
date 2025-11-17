import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";

export default function Home() {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleTipoPlano = (tipo: string) => {
    navigation.navigate("PerfilProfissional", { tipo });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <View style={styles.logoIcon} />
        </View>
        <Text style={styles.titulo}>LifeShift</Text>
      </View>

      <View style={styles.cardPrincipal}>
        <Text style={styles.tituloCard}>Transforme sua Carreira</Text>
        <Text style={styles.descricaoCard}>
          Planeje sua transição de carreira com o poder da Inteligência
          Artificial.
        </Text>
        <Text style={styles.descricaoCard}>
          Planos personalizados em 6 meses.
        </Text>
      </View>

      <View style={styles.opcoesContainer}>
        <TouchableOpacity
          style={styles.opcaoCard}
          onPress={() => handleTipoPlano("ia-avancada")}
        >
          <View style={[styles.iconeContainer, styles.iconeIAAvancada]}>
            <Ionicons name="sparkles" size={28} color="#FFF" />
          </View>
          <Text style={styles.opcaoTitulo}>IA Avançada</Text>
          <Text style={styles.opcaoDescricao}>
            Recomendações personalizadas para você
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoCard}
          onPress={() => handleTipoPlano("crescimento")}
        >
          <View style={[styles.iconeContainer, styles.iconeCrescimento]}>
            <Ionicons name="trending-up" size={28} color="#FFF" />
          </View>
          <Text style={styles.opcaoTitulo}>Crescimento</Text>
          <Text style={styles.opcaoDescricao}>
            Plano estruturado de 6 meses
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.opcaoCard}
          onPress={() => handleTipoPlano("objetivo")}
        >
          <View style={[styles.iconeContainer, styles.iconeObjetivo]}>
            <Ionicons name="radio-button-on" size={28} color="#FFF" />
          </View>
          <Text style={styles.opcaoTitulo}>Objetivo</Text>
          <Text style={styles.opcaoDescricao}>
            Alcance a carreira dos sonhos
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.botaoComecar}
        onPress={() => handleTipoPlano("padrao")}
      >
        <Text style={styles.botaoComecarTexto}>Começar Agora</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Global Solution FIAP 2025/2 — O Futuro do Trabalho
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E9F5",
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    alignItems: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 30,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: "#5B7FFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  logoIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#4169E1",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "600",
    color: "#1F2937",
  },
  cardPrincipal: {
    backgroundColor: "#D1D9F5",
    borderRadius: 20,
    padding: 24,
    width: "100%",
    marginBottom: 30,
  },
  tituloCard: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
    textAlign: "center",
  },
  descricaoCard: {
    fontSize: 14,
    color: "#4B5563",
    textAlign: "center",
    lineHeight: 20,
  },
  opcoesContainer: {
    width: "100%",
    marginBottom: 30,
  },
  opcaoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  iconeContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  iconeIAAvancada: {
    backgroundColor: "#5B7FFF",
  },
  iconeCrescimento: {
    backgroundColor: "#5B7FFF",
  },
  iconeObjetivo: {
    backgroundColor: "#5B7FFF",
  },
  opcaoTitulo: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 6,
  },
  opcaoDescricao: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
  },
  botaoComecar: {
    backgroundColor: "#5B7FFF",
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 60,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  botaoComecarTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    fontSize: 11,
    color: "#9CA3AF",
    textAlign: "center",
  },
});
