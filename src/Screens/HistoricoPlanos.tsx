import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "../types/navigation";
import { Plano } from "../types/index";
import { useAuth } from "../Contexts/AuthContext";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebaseConfig";

type HistoricoPlanosScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "HistoricoPlanos"
>;

type Props = {
  navigation: HistoricoPlanosScreenNavigationProp;
};

export default function HistoricoPlanos({ navigation }: Props) {
  const { user } = useAuth();
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarPlanos();
  }, []);

  const carregarPlanos = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const planosRef = collection(db, "planos");
      // Query apenas com where (sem orderBy) para evitar necessidade de índice
      const q = query(
        planosRef,
        where("userId", "==", user.uid)
      );

      const querySnapshot = await getDocs(q);
      const planosData: Plano[] = [];

      querySnapshot.forEach((doc) => {
        planosData.push({
          id: doc.id,
          ...doc.data(),
        } as Plano);
      });

      // Ordenar localmente por createdAt (descending)
      planosData.sort((a, b) => {
        const dateA = a.createdAt instanceof Date ? a.createdAt : new Date(a.createdAt);
        const dateB = b.createdAt instanceof Date ? b.createdAt : new Date(b.createdAt);
        return dateB.getTime() - dateA.getTime();
      });

      setPlanos(planosData);
    } catch (error) {
      console.error("Erro ao carregar planos:", error);
      Alert.alert("Erro", "Não foi possível carregar seus planos salvos.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerDetalhes = (plano: Plano) => {
    navigation.navigate("PlanoGerado", { plano });
  };

  const handleDeletarPlano = (planoId: string) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este plano?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteDoc(doc(db, "planos", planoId));
              setPlanos(planos.filter((p) => p.id !== planoId));
              Alert.alert("Sucesso", "Plano excluído com sucesso!");
            } catch (error) {
              console.error("Erro ao deletar plano:", error);
              Alert.alert("Erro", "Não foi possível excluir o plano.");
            }
          },
        },
      ]
    );
  };

  const formatarData = (data: Date | any) => {
    if (!data) return "";
    
    // Se for Timestamp do Firebase
    if (data.toDate) {
      return data.toDate().toLocaleDateString("pt-BR");
    }
    
    // Se for Date
    if (data instanceof Date) {
      return data.toLocaleDateString("pt-BR");
    }
    
    return "";
  };

  const renderPlano = ({ item }: { item: Plano }) => (
    <View style={styles.planoCard}>
      <View style={styles.planoHeader}>
        <View style={styles.planoInfo}>
          <Text style={styles.profissaoAtual} numberOfLines={1}>
            {item.profissaoAtual}
          </Text>
          <View style={styles.seta}>
            <Ionicons name="arrow-forward" size={16} color="#5B7FFF" />
          </View>
          <Text style={styles.profissaoDesejada} numberOfLines={1}>
            {item.profissaoDesejada}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleDeletarPlano(item.id)}
          style={styles.btnDelete}
        >
          <Ionicons name="trash-outline" size={20} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <View style={styles.planoMeta}>
        <Ionicons name="calendar-outline" size={14} color="#6B7280" />
        <Text style={styles.dataText}>{formatarData(item.createdAt)}</Text>
        
        <View style={styles.badge}>
          <Text style={styles.badgeText}>iniciante</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.btnVerDetalhes}
        onPress={() => handleVerDetalhes(item)}
      >
        <Ionicons name="eye-outline" size={16} color="#FFF" />
        <Text style={styles.btnVerDetalhesText}>Ver Detalhes</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="document-text-outline" size={64} color="#9CA3AF" />
      <Text style={styles.emptyTitle}>Nenhum plano salvo</Text>
      <Text style={styles.emptyText}>
        Você ainda não criou nenhum plano de carreira.
      </Text>
      <TouchableOpacity
        style={styles.btnCriarPlano}
        onPress={() => navigation.navigate("Home" as any)}
      >
        <Ionicons name="add-circle-outline" size={20} color="#FFF" />
        <Text style={styles.btnCriarPlanoText}>Criar Primeiro Plano</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.btnVoltar}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
          <Text style={styles.btnVoltarText}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.titleContainer}>
        <View style={styles.logo}>
          <View style={styles.logoIcon} />
        </View>
        <Text style={styles.titulo}>LifeShift</Text>
      </View>

      <View style={styles.subtituloContainer}>
        <Text style={styles.subtitulo}>Seus Planos Salvos</Text>
        <Text style={styles.descricao}>
          Gerencie e visualize seus planos de requalificação
        </Text>
      </View>

      <FlatList
        data={planos}
        renderItem={renderPlano}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading ? renderEmpty : null}
        refreshing={loading}
        onRefresh={carregarPlanos}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E9F5",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  btnVoltar: {
    flexDirection: "row",
    alignItems: "center",
  },
  btnVoltarText: {
    fontSize: 16,
    color: "#1F2937",
    marginLeft: 8,
    fontWeight: "500",
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  logo: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#5B7FFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  logoIcon: {
    width: 16,
    height: 16,
    borderRadius: 4,
    backgroundColor: "#4169E1",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1F2937",
  },
  subtituloContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 4,
  },
  descricao: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  planoCard: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  planoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  planoInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },
  profissaoAtual: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    maxWidth: "40%",
  },
  seta: {
    marginHorizontal: 8,
  },
  profissaoDesejada: {
    fontSize: 15,
    fontWeight: "600",
    color: "#5B7FFF",
    maxWidth: "40%",
  },
  btnDelete: {
    padding: 4,
  },
  planoMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  dataText: {
    fontSize: 13,
    color: "#6B7280",
    marginLeft: 6,
    marginRight: 12,
  },
  badge: {
    backgroundColor: "#E5E9F5",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    color: "#5B7FFF",
    fontWeight: "500",
  },
  btnVerDetalhes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5B7FFF",
    paddingVertical: 12,
    borderRadius: 10,
  },
  btnVerDetalhesText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFF",
    marginLeft: 6,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },
  btnCriarPlano: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5B7FFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    shadowColor: "#5B7FFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  btnCriarPlanoText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
    marginLeft: 8,
  },
});
