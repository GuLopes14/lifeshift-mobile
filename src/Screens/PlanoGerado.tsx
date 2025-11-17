import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Linking,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";
import { Curso } from "../types/index";

type PlanoGeradoScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "PlanoGerado"
>;
type PlanoGeradoScreenRouteProp = RouteProp<RootStackParamList, "PlanoGerado">;

type Props = {
  navigation: PlanoGeradoScreenNavigationProp;
  route: PlanoGeradoScreenRouteProp;
};

interface CursoComId extends Curso {
  id: string;
  duracao?: string;
}

export default function PlanoGerado({ navigation, route }: Props) {
  const plano = route.params?.plano;

  // Adiciona id e duracao aos cursos vindos da IA
  const cursos: CursoComId[] = useMemo(() => {
    return plano?.cursos.map((curso, index) => ({
      ...curso,
      id: `${curso.mes}`,
      duracao: "4 semanas",
    })) || [];
  }, [plano?.cursos]);
  
  const dicas: string[] = plano?.dicas || [];
  const profissaoAtual = plano?.profissaoAtual || "";
  const profissaoDesejada = plano?.profissaoDesejada || "";

  const handleAbrirCurso = (link: string) => {
    Linking.openURL(link);
  };

  const handleVerHistorico = () => {
    navigation.navigate("Tabs", { screen: "HistoricoPlanos" } as any);
  };

  const renderCurso = ({ item }: { item: CursoComId }) => (
    <View style={styles.cursoCard}>
      <View style={styles.cursoHeader}>
        <View style={styles.mesContainer}>
          <Text style={styles.mesNumero}>{item.mes}</Text>
          <Text style={styles.mesLabel}>MÊS</Text>
        </View>
        <View style={styles.cursoInfo}>
          <Text style={styles.cursoTitulo}>{item.nome}</Text>
          <View style={styles.cursoMeta}>
            <Ionicons name="book-outline" size={14} color="#6B7280" />
            <Text style={styles.cursoPlataforma}>{item.plataforma}</Text>
          </View>
          {item.duracao && (
            <View style={styles.cursoMeta}>
              <Ionicons name="time-outline" size={14} color="#6B7280" />
              <Text style={styles.cursoDuracao}>{item.duracao}</Text>
            </View>
          )}
        </View>
      </View>
      <TouchableOpacity
        style={styles.btnAcessar}
        onPress={() => handleAbrirCurso(item.link)}
      >
        <Text style={styles.btnAcessarText}>Acessar Curso</Text>
        <Ionicons name="arrow-forward" size={16} color="#5B7FFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cursos}
        renderItem={renderCurso}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <View style={styles.headerContent}>
                <View style={styles.logo}>
                  <View style={styles.logoIcon} />
                </View>
                <Text style={styles.titulo}>LifeShift</Text>
              </View>
              <TouchableOpacity onPress={handleVerHistorico}>
                <Text style={styles.btnHistorico}>Ver Histórico</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.banner}>
              <View style={styles.bannerIconContainer}>
                <Ionicons
                  name="checkmark-circle"
                  size={32}
                  color="#FFF"
                />
              </View>
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitulo}>
                  Seu Plano Está Pronto!
                </Text>
                <Text style={styles.bannerSubtitulo}>
                  {profissaoAtual} → {profissaoDesejada}
                </Text>
              </View>
            </View>

            <View style={styles.secaoHeader}>
              <Text style={styles.secaoTitulo}>Seu Roteiro de Aprendizado</Text>
              <Text style={styles.secaoSubtitulo}>
                Siga este plano mês a mês para alcançar seu objetivo
              </Text>
            </View>
          </>
        }
        ListFooterComponent={
          <>
            {dicas.length > 0 && (
              <View style={styles.dicasContainer}>
                <Text style={styles.dicasTitulo}>Dicas para o Sucesso</Text>
                {dicas.map((dica, index) => (
                  <View key={index} style={styles.dicaItem}>
                    <View style={styles.dicaIconContainer}>
                      <Ionicons
                        name="bulb-outline"
                        size={20}
                        color="#5B7FFF"
                      />
                    </View>
                    <Text style={styles.dicaTexto}>{dica}</Text>
                  </View>
                ))}
              </View>
            )}

            <TouchableOpacity
              style={styles.btnNovoPerfil}
              onPress={() => navigation.navigate("Tabs", { screen: "Home" } as any)}
            >
              <Ionicons name="add-circle-outline" size={20} color="#FFF" />
              <Text style={styles.btnNovoPerfilText}>
                Criar Novo Plano
              </Text>
            </TouchableOpacity>

            <View style={styles.footerSpace} />
          </>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E9F5",
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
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
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
  },
  btnHistorico: {
    fontSize: 14,
    color: "#5B7FFF",
    fontWeight: "500",
  },
  banner: {
    flexDirection: "row",
    backgroundColor: "#5B7FFF",
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#5B7FFF",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  bannerIconContainer: {
    marginRight: 16,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitulo: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFF",
    marginBottom: 4,
  },
  bannerSubtitulo: {
    fontSize: 14,
    color: "#E5E9F5",
  },
  secaoHeader: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  secaoTitulo: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 6,
  },
  secaoSubtitulo: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  cursoCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cursoHeader: {
    flexDirection: "row",
    marginBottom: 16,
  },
  mesContainer: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#5B7FFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  mesNumero: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFF",
  },
  mesLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#E5E9F5",
    marginTop: -4,
  },
  cursoInfo: {
    flex: 1,
  },
  cursoTitulo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
    lineHeight: 22,
  },
  cursoMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  cursoPlataforma: {
    fontSize: 13,
    color: "#6B7280",
    marginLeft: 6,
  },
  cursoDuracao: {
    fontSize: 13,
    color: "#6B7280",
    marginLeft: 6,
  },
  btnAcessar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E5E9F5",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  btnAcessarText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#5B7FFF",
    marginRight: 6,
  },
  dicasContainer: {
    backgroundColor: "#FFF",
    marginHorizontal: 24,
    marginTop: 8,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  dicasTitulo: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 16,
  },
  dicaItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  dicaIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E5E9F5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  dicaTexto: {
    flex: 1,
    fontSize: 14,
    color: "#4B5563",
    lineHeight: 20,
  },
  btnNovoPerfil: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#5B7FFF",
    marginHorizontal: 24,
    paddingVertical: 16,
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
  btnNovoPerfilText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFF",
    marginLeft: 8,
  },
  footerSpace: {
    height: 20,
  },
});
