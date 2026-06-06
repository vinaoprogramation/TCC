import React from "react";
import { Text } from "react-native";
import { NavigationContainer } from '@react-navigation/native';


import { useState, useEffect } from "react";

import { createNativeStackNavigator } from '@react-navigation/native-stack';


import HomeScreen from "./src/Telas/HomeScreen";
import Login from "./src/Telas/Login";
import Modelos from "./src/Telas/Modelos";
import Perfil from "./src/Telas/Perfil";
import Detalhes from "./src/Telas/Componentes/Modelos/Detalhes";
import Registro from "./src/Telas/Registro";
import Nome from "./src/Telas/Nome";


const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >

        <Stack.Screen
          component={Login} name="Login"
        />

        <Stack.Screen
          component={Registro} name="Registro"
        />

        <Stack.Screen
          component={Nome} name="Nome"
        />


        <Stack.Screen
          component={HomeScreen} name="HomeScreen"
        />

        <Stack.Screen
          component={Detalhes} name="Detalhes"
        />

        


        <Stack.Screen 
        component={Modelos} name="Modelos"
        />

        <Stack.Screen
          component={Perfil} name="Perfil"
        />

      </Stack.Navigator>
    </NavigationContainer>

  )
}
