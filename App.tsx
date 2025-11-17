import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { AuthProvider, useAuth } from "./src/Contexts/AuthContext";
import { RootStackParamList } from "./src/types/navigation";

// Screens
import Login from "./src/Screens/Login";
import Cadastro from "./src/Screens/Cadastro";
import Home from "./src/Screens/Home";
import PerfilProfissional from "./src/Screens/PerfilProfissional";
import GerandoPlano from "./src/Screens/GerandoPlano";
import PlanoGerado from "./src/Screens/PlanoGerado";
import HistoricoPlanos from "./src/Screens/HistoricoPlanos";

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#5B7FFF",
        tabBarInactiveTintColor: "#9CA3AF",
        tabBarStyle: {
          backgroundColor: "#FFF",
          borderTopWidth: 1,
          borderTopColor: "#E5E7EB",
          paddingBottom: 8,
          paddingTop: 8,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600" as any,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "HistoricoPlanos") {
            iconName = focused ? "time" : "time-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ tabBarLabel: "Início" }}
      />
      <Tab.Screen
        name="HistoricoPlanos"
        component={HistoricoPlanos}
        options={{ tabBarLabel: "Histórico" }}
      />
    </Tab.Navigator>
  );
}

// Stack Navigator Principal
function AppNavigator() {
  const { user } = useAuth();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: "#E5E9F5" },
      }}
    >
      {!user ? (
        // Auth Stack - usuário não autenticado
        <>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Cadastro" component={Cadastro} />
        </>
      ) : (
        // App Stack - usuário autenticado
        <>
          <Stack.Screen name="Tabs" component={TabNavigator} />
          <Stack.Screen
            name="PerfilProfissional"
            component={PerfilProfissional}
          />
          <Stack.Screen name="GerandoPlano" component={GerandoPlano} />
          <Stack.Screen name="PlanoGerado" component={PlanoGerado} />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
}
