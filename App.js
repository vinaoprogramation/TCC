import React from "react";
import { Text } from "react-native";
import { NavigationContainer } from '@react-navigation/native';


import { useState, useEffect } from "react";

import { createNativeStackNavigator } from '@react-navigation/native-stack';


import HomeScreen from "./src/Telas/HomeScreen";
import Login from "./src/Telas/Login";
import Modelos from "./src/Telas/Modelos";
import Perfil from "./src/Telas/Perfil";

import { API } from "./servidor/api";

const Stack = createNativeStackNavigator();


export default function App() {


  const [impressoes, setImpressoes] = useState([])

  async function carregarImpressoes() {
    const resposta = await fetch(API);
    const dados = await resposta.json();
    setImpressoes(dados)
  }

  async function adicionarImpressoes(novaImpressao) {
    console.log(novaImpressao);
    await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novaImpressao)
    });

    carregarImpressoes();

  }


  async function deletarImpressoes(id) {

    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });
    carregarImpressoes();
  }


  useEffect(() => {
    carregarImpressoes();
  }, []);



  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen
          component={HomeScreen} name="HomeScreen"
        />
        <Stack.Screen
          component={Login} name="Login"
        />


        <Stack.Screen name="Modelos">
          {(props) => (

            <Modelos

              {...props}
              impressoes={impressoes}
              carregarImpressoes={carregarImpressoes}
              deletarImpressoes={deletarImpressoes}
              adicionarImpressoes={adicionarImpressoes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          component={Perfil} name="Perfil"
        />

      </Stack.Navigator>
    </NavigationContainer>

  )
}
