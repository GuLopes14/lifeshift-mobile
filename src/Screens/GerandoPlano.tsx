import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute, RouteProp, useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import { generateCareerPlan } from "../services/planAI";
import { useAuth } from "../Contexts/AuthContext";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebaseConfig";

type GerandoRouteProp = RouteProp<RootStackParamList, "GerandoPlano">;
type GerandoNavigationProp = StackNavigationProp<RootStackParamList, "GerandoPlano">;

export default function GerandoPlano() {
  const [etapa, setEtapa] = useState(0);
  const fadeAnim1 = useState(new Animated.Value(0.3))[0];
  const fadeAnim2 = useState(new Animated.Value(0.3))[0];
  const fadeAnim3 = useState(new Animated.Value(0.3))[0];
  const rotateAnim = useState(new Animated.Value(0))[0];

  const etapas = [
    { id: 1, texto: "Processando dados", icon: "checkmark-circle" },
    { id: 2, texto: "Analisando competências", icon: "analytics" },
    { id: 3, texto: "Gerando recomendações", icon: "flash" },
  ];

  const route = useRoute<GerandoRouteProp>();
  const navigation = useNavigation<GerandoNavigationProp>();
  const { user } = useAuth();
  const profile = route.params?.profile;

  useEffect(() => {
    let isMounted = true;
    // Animação de rotação do ícone principal
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: true,
      })
    ).start();
    // Sequência visual de etapas (inicia em 1)
    const timer1 = setTimeout(() => {
      if (!isMounted) return;
      setEtapa(1);
      Animated.timing(fadeAnim1, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 300);

    // Dispara a geração do plano
    (async () => {
      try {
        // etapa 2
        setTimeout(() => {
          if (!isMounted) return;
          setEtapa(2);
          Animated.timing(fadeAnim2, { toValue: 1, duration: 500, useNativeDriver: true }).start();
        }, 1200);

        // Chama a AI para gerar plano
        const aiResult = await generateCareerPlan({
          nomeCompleto: profile?.nomeCompleto,
          profissaoAtual: profile?.profissaoAtual,
          profissaoDesejada: profile?.profissaoDesejada,
          habilidadesAtuais: profile?.habilidadesAtuais,
          nivelExperiencia: profile?.nivelExperiencia,
        });

        // etapa 3
        setEtapa(3);
        Animated.timing(fadeAnim3, { toValue: 1, duration: 500, useNativeDriver: true }).start();

        // Salvar plano no Firestore
        const planoToSave = {
          userId: user?.uid || null,
          profileId: profile?.id || null,
          profissaoAtual: aiResult.profissaoAtual,
          profissaoDesejada: aiResult.profissaoDesejada,
          cursos: aiResult.cursos,
          dicas: aiResult.dicas,
          createdAt: serverTimestamp(),
        } as any;

        const ref = await addDoc(collection(db, "planos"), planoToSave);

        // Navegar para PlanoGerado com o objeto (inclui id local e createdAt approximado)
        const planoNav = {
          id: ref.id,
          ...planoToSave,
          createdAt: new Date().toISOString(),
        } as any;

        setTimeout(() => {
          if (!isMounted) return;
          navigation.navigate("PlanoGerado", { plano: planoNav });
        }, 700);
      } catch (error) {
        console.error("Erro gerando plano:", error);
        Alert && Alert.alert && Alert.alert("Erro", "Não foi possível gerar o plano. Tente novamente.");
        navigation.goBack();
      }
    })();

    return () => {
      isMounted = false;
      clearTimeout(timer1);
    };
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const getOpacityForEtapa = (id: number) => {
    if (id === 1) return fadeAnim1;
    if (id === 2) return fadeAnim2;
    if (id === 3) return fadeAnim3;
    return new Animated.Value(0.3);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <View style={styles.logoIcon} />
        </View>
        <Text style={styles.titulo}>LifeShift</Text>
      </View>

      <View style={styles.loadingContainer}>
        <View style={styles.iconCircle}>
          <Animated.View style={{ transform: [{ rotate: spin }] }}>
            <Ionicons name="sync" size={48} color="#FFF" />
          </Animated.View>
        </View>
      </View>

      <Text style={styles.tituloLoading}>Analisando seu perfil...</Text>
      <Text style={styles.descricao}>
        Nossa IA está criando seu plano de carreira personalizado
      </Text>

      <View style={styles.etapasContainer}>
        {etapas.map((item, index) => (
          <Animated.View
            key={item.id}
            style={[
              styles.etapaItem,
              { opacity: getOpacityForEtapa(item.id) },
            ]}
          >
            <View
              style={[
                styles.etapaIconContainer,
                etapa >= item.id && styles.etapaIconActive,
              ]}
            >
              <Ionicons
                name={item.icon as any}
                size={20}
                color={etapa >= item.id ? "#5B7FFF" : "#9CA3AF"}
              />
            </View>
            <Text
              style={[
                styles.etapaTexto,
                etapa >= item.id && styles.etapaTextoActive,
              ]}
            >
              {item.texto}
            </Text>
            {etapa > item.id && (
              <Ionicons
                name="checkmark-circle"
                size={20}
                color="#10B981"
                style={styles.checkIcon}
              />
            )}
            {etapa === item.id && (
              <ActivityIndicator
                size="small"
                color="#5B7FFF"
                style={styles.loadingIcon}
              />
            )}
          </Animated.View>
        ))}
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View
            style={[
              styles.progressFill,
              {
                width: `${(etapa / 3) * 100}%`,
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E9F5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    position: "absolute",
    top: 60,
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
  loadingContainer: {
    marginBottom: 30,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#5B7FFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#5B7FFF",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  tituloLoading: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 12,
    textAlign: "center",
  },
  descricao: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  etapasContainer: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  etapaItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  etapaIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  etapaIconActive: {
    backgroundColor: "#E5E9F5",
  },
  etapaTexto: {
    flex: 1,
    fontSize: 15,
    color: "#9CA3AF",
  },
  etapaTextoActive: {
    color: "#1F2937",
    fontWeight: "500",
  },
  checkIcon: {
    marginLeft: 8,
  },
  loadingIcon: {
    marginLeft: 8,
  },
  progressContainer: {
    width: "100%",
    marginTop: 20,
  },
  progressBar: {
    width: "100%",
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#5B7FFF",
    borderRadius: 3,
  },
});
