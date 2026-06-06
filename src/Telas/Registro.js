import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Dimensions, ScrollView } from "react-native";

const width = Dimensions.get('screen').width;
const height = Dimensions.get('screen').height;

import useImpressaoStore from "../store/useImpressaoStore";

export default function Registro({ navigation }) {
  const cadastrarLogin = useImpressaoStore((state) => state.cadastrarLogin);
  const registrado = useImpressaoStore((state) => state.registrado);
  const fazerLogin = useImpressaoStore((state) => state.fazerLogin);
  const logado = useImpressaoStore((state) => state.logado);

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  // 1. Monitora o registro. Quando virar true, faz o login automático usando o estado local
  useEffect(() => {
    if (registrado && email && senha) {
      fazerLogin(email, senha);
    }
  }, [registrado]);

  // 2. Monitora o login. Quando virar true, vai para a tela de Nome
  useEffect(() => {
    if (logado) {
      navigation.navigate('Nome');
    }
  }, [logado, navigation]);

  return (
    <ScrollView style={estilos.fundo}>
      <Text style={estilos.titulo}>Se Cadastre</Text>
      
      <View style={estilos.inputs}>
        <TextInput
          placeholder="Email: exemplo@gmail.com"
          value={email}
          onChangeText={setEmail}
          style={estilos.input}
          keyboardType="email-address"
          keyboardAppearance="dark"
        />

        <TextInput
          placeholder="Senha: senhaExemplo123"
          value={senha}
          onChangeText={setSenha}
          style={estilos.input}
          secureTextEntry={true} // Oculta a senha por segurança
          keyboardAppearance="dark"
        />
      </View>

      <TouchableOpacity 
        style={estilos.botaoCadastrar}
        onPress={() => {
          if (!email.trim() || !senha.trim()) {
            alert("Faltam informações.");
            return;
          }
          cadastrarLogin(email, senha);
        }}
      >
        <Text style={estilos.textoEntrar}>Cadastrar-se</Text>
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
  inputs: {
    width: width - 20,
    height: 200,
    justifyContent: 'center',
    borderRadius: 5,
    padding: 5,
    marginHorizontal: 'auto',
  },
  input: {
    textAlign: 'left',
    fontSize: 16,
    fontWeight: 'normal',
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 8,
    elevation: 5,
    paddingHorizontal: 15
  },
  botaoCadastrar: {
    backgroundColor: 'white',
    width: width - 100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2,
    marginTop: 20
  },
  textoEntrar: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});