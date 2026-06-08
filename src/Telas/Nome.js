import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Dimensions, ScrollView } from "react-native";

const width = Dimensions.get('screen').width;
const height = Dimensions.get('screen').height;

import useImpressaoStore from "../store/useImpressaoStore";

export default function Nome({ navigation }) {
  const cadastrarUsuario = useImpressaoStore((state) => state.cadastrarUsuario);
  const login = useImpressaoStore((state) => state.login);
  const cadastrado = useImpressaoStore((state) => state.cadastrado);

  // Captura o e-mail salvo na Store pelo login automático
  const email = login?.email; 
  const senha = login?.senha; 

  // Quando o nome for salvo com sucesso no banco, joga para a Home
  useEffect(() => {
    if (cadastrado) {
      navigation.navigate('AppInterno'); // ⚠️ Garanta que esse nome bate com o seu App.js
    }
  }, [cadastrado, navigation]);

  const [nome, setNome] = useState("");

  return (
    <ScrollView style={estilos.fundo}>
      <Text style={estilos.titulo}>Bem Vindo!</Text>
      
      <View style={estilos.textosMeio}>
        <Text style={estilos.saudacao}>Olá...</Text>
        <TextInput
          placeholder="Digite seu nome"
          value={nome}
          onChangeText={setNome}
          style={estilos.input}
          scrollEnabled={false}
          multiline={false}
        />
      </View>

      <TouchableOpacity
        style={estilos.botaoEntrar}
        onPress={() => {
          if (!nome.trim()) {
            alert("Por favor, digite seu nome.");
            return;
          }
          if (!email) {
            alert("Erro: E-mail não encontrado no estado. Refaça o cadastro.");
            return;
          }
          
          // Dispara o PUT passando os dois parâmetros esperados pela sua Store atual
          cadastrarUsuario(nome, email, senha);
        }}
      >
        <Text style={estilos.textoEntrar}>Confirmar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    backgroundColor: '#7cc4ff',
    width: width,
    height: height,
  },
  titulo: {
    fontSize: 30,
    textAlign: 'center',
    marginTop: 200,
  },
  textosMeio: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 50,
    width: width
  },
  saudacao: {
    fontSize: 26,
    marginHorizontal: 5,
    paddingBottom: 5,
  },
  input: {
    fontSize: 22,
    marginHorizontal: 5,
    backgroundColor: 'white',
    borderRadius: 8,
    width: 220,
    height: 50,
    elevation: 5,
    paddingHorizontal: 10,
    textAlign: 'left'
  },
  botaoEntrar: {
    backgroundColor: 'white',
    width: width - 100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2
  },
  textoEntrar: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});