import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

// Importação das Telas
import HomeScreen from "./src/Telas/HomeScreen";
import Login from "./src/Telas/Login";
import Modelos from "./src/Telas/Modelos";
import Perfil from "./src/Telas/Perfil";
import Detalhes from "./src/Telas/Componentes/Modelos/Detalhes";
import Registro from "./src/Telas/Registro";
import Nome from "./src/Telas/Nome";

// Importação do seu Menu Lateral Customizado
import MenuLateral from "./src/Telas/Componentes/Globais/MenuLateral";

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

// Esta função agrupa as telas que terão acesso aox Menu Lateral por gesto
function NavegacaoInterna() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <MenuLateral {...props} />}
      screenOptions={{
        headerShown: false,    // Oculta a barra superior padrão do Drawer
        drawerPosition: 'left', // Garante a abertura da esquerda para a direita
        swipeEnabled: true,     // Ativa o gesto de puxar a tela para abrir
               // 1. Tipo de animação: 'front', 'back' ou 'slide'
        drawerType: 'slide', 

        // 2. Largura customizada do menu (ex: 280 pixels)
        drawerStyle: {
          width: 280, 
        },

        // 3. Customiza a cor de fundo da tela de trás (com transparência)
        // Use 'transparent' se quiser remover o efeito escuro completamente
        overlayColor: 'rgba(0, 0, 0, 0.5)', 
 swipeEdgeWidth: 500, 
        
        // 🎛️ Gestos calibrados para exigir firmeza sem travar o app
        gestureHandlerProps: {
          activeOffsetX: [-20, 40], // Exige 40px para abrir (firme e seguro)
          failOffsetY: [-15, 15],   // Protege a rolagem das suas listas
        },

        // ⏳ O limite prático da lentidão e suavidade extrema
        drawerAnimationConfigs: {
          timing: {
            duration: 800, // 800ms a 1 segundo é o máximo recomendado para não parecer travado
          },
          spring: {
            stiffness: 300,   // Mola bem relaxada e sem pressa
            damping: 40,      // Freio equilibrado para a mola conseguir se mover
            mass: 5,          // Menu muito pesado (alta inércia), gerando o deslize lento
            overshootClamping: true, // Evita que o menu passe do limite e fique quicando
            restDisplacementThreshold: 0.01,
            restSpeedThreshold: 0.01,
          }
        }

      }}
    >
      <Drawer.Screen name="HomeScreen" component={HomeScreen} />
      <Drawer.Screen name="Modelos" component={Modelos} />
      <Drawer.Screen name="Perfil" component={Perfil} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Fluxo de Autenticação */}
        <Stack.Screen component={Login} name="Login" />
        <Stack.Screen component={Registro} name="Registro" />
        <Stack.Screen component={Nome} name="Nome" />
        <Stack.Screen component={HomeScreen} name="HomeScreen" />

        {/* Fluxo Interno com Menu Lateral Integrado */}
        <Stack.Screen component={NavegacaoInterna} name="AppInterno" />

        {/* Telas que não precisam de Menu Lateral (ex: Detalhes) */}
        <Stack.Screen component={Detalhes} name="Detalhes" />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
