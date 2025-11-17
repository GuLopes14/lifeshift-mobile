import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import { useAuth } from "../Contexts/AuthContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";

type PerfilProfissionalRouteProp = RouteProp<
  RootStackParamList,
  "PerfilProfissional"
>;

export default function PerfilProfissional() {
  const navigation =
    useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<PerfilProfissionalRouteProp>();
  const { user } = useAuth();

  const [nomeCompleto, setNomeCompleto] = useState("");
  const [profissaoAtual, setProfissaoAtual] = useState("");
  const [profissaoDesejada, setProfissaoDesejada] = useState("");
  const [habilidadesAtuais, setHabilidadesAtuais] = useState("");
  const [nivelExperiencia, setNivelExperiencia] = useState("");
  const [loading, setLoading] = useState(false);
  const [showNivelPicker, setShowNivelPicker] = useState(false);

  const niveisExperiencia = ["Iniciante", "Intermediário", "Avançado", "Especialista"];

  const handleGerarPlano = async () => {
    if (!nomeCompleto || !profissaoAtual || !profissaoDesejada || !habilidadesAtuais) {
      Alert.alert("Atenção", "Preencha todos os campos obrigatórios");
      return;
    }

    setLoading(true);
    try {
      // Salvar perfil no Firestore
      const profileData = {
        userId: user?.uid,
        nomeCompleto,
        profissaoAtual,
        profissaoDesejada,
        habilidadesAtuais,
        nivelExperiencia: nivelExperiencia || "Não informado",
        createdAt: new Date(),
      };

      const profileRef = await addDoc(collection(db, "profiles"), profileData);

      // Navega para tela de geração com loading para a IA processar
      // Remove createdAt antes de passar para navegação (não é serializável)
      const profileForNavigation = {
        id: profileRef.id,
        userId: user?.uid,
        nomeCompleto,
        profissaoAtual,
        profissaoDesejada,
        habilidadesAtuais,
        nivelExperiencia: nivelExperiencia || "Não informado",
      };
      navigation.navigate("GerandoPlano", {
        profile: profileForNavigation,
      });
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
      Alert.alert("Erro", "Não foi possível salvar o perfil. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.logoHeader}>
          <View style={styles.logoIconSmall} />
        </View>
        <Text style={styles.titulo}>LifeShift</Text>
        <TouchableOpacity>
          <Ionicons name="share-outline" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Monte seu Perfil</Text>
          <Text style={styles.cardDescricao}>
            Essas informações ajudarão a IA a criar seu plano personalizado
          </Text>

          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Ionicons name="person-outline" size={16} color="#5B7FFF" />
              <Text style={styles.label}>Nome completo</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              placeholderTextColor="#9CA3AF"
              value={nomeCompleto}
              onChangeText={setNomeCompleto}
            />
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Ionicons name="briefcase-outline" size={16} color="#5B7FFF" />
              <Text style={styles.label}>Profissão atual</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Ex: Assistente Administrativo"
              placeholderTextColor="#9CA3AF"
              value={profissaoAtual}
              onChangeText={setProfissaoAtual}
            />
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Ionicons name="star-outline" size={16} color="#5B7FFF" />
              <Text style={styles.label}>Profissão desejada</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="Ex: Cientista de Dados"
              placeholderTextColor="#9CA3AF"
              value={profissaoDesejada}
              onChangeText={setProfissaoDesejada}
            />
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Ionicons name="bulb-outline" size={16} color="#5B7FFF" />
              <Text style={styles.label}>Habilidades atuais</Text>
            </View>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Descreva suas principais habilidades (ex: Excel, comunicação, organização)"
              placeholderTextColor="#9CA3AF"
              value={habilidadesAtuais}
              onChangeText={setHabilidadesAtuais}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Ionicons name="bar-chart-outline" size={16} color="#5B7FFF" />
              <Text style={styles.label}>Nível de experiência</Text>
            </View>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowNivelPicker(!showNivelPicker)}
            >
              <Text
                style={[
                  styles.pickerText,
                  !nivelExperiencia && styles.placeholderText,
                ]}
              >
                {nivelExperiencia || "Selecione seu nível"}
              </Text>
              <Ionicons
                name={showNivelPicker ? "chevron-up" : "chevron-down"}
                size={20}
                color="#9CA3AF"
              />
            </TouchableOpacity>

            {showNivelPicker && (
              <View style={styles.pickerOptions}>
                {niveisExperiencia.map((nivel) => (
                  <TouchableOpacity
                    key={nivel}
                    style={styles.pickerOption}
                    onPress={() => {
                      setNivelExperiencia(nivel);
                      setShowNivelPicker(false);
                    }}
                  >
                    <Text style={styles.pickerOptionText}>{nivel}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[styles.botaoGerar, loading && styles.botaoDisabled]}
            onPress={handleGerarPlano}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.botaoTexto}>Gerar Plano com IA</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  logoHeader: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#5B7FFF",
    justifyContent: "center",
    alignItems: "center",
  },
  logoIconSmall: {
    width: 18,
    height: 18,
    borderRadius: 5,
    backgroundColor: "#4169E1",
  },
  titulo: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTitulo: {
    fontSize: 22,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
  },
  cardDescricao: {
    fontSize: 14,
    color: "#6B7280",
    marginBottom: 24,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#374151",
    marginLeft: 6,
  },
  input: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#1F2937",
  },
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  pickerButton: {
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  pickerText: {
    fontSize: 15,
    color: "#1F2937",
  },
  placeholderText: {
    color: "#9CA3AF",
  },
  pickerOptions: {
    marginTop: 8,
    backgroundColor: "#FFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
  },
  pickerOption: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  pickerOptionText: {
    fontSize: 15,
    color: "#1F2937",
  },
  botaoGerar: {
    backgroundColor: "#5B7FFF",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,
  },
  botaoDisabled: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
