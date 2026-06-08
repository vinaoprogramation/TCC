import React from "react";

import { useState, useEffect } from "react";

import { View, Text, TouchableOpacity, TextInput, StyleSheet, Dimensions, ScrollView } from "react-native";

const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

import useImpressaoStore from "../store/useImpressaoStore";

export default function Login({navigation}){
  const fazerLogin  = useImpressaoStore((state) => state.fazerLogin);
  const logado = useImpressaoStore((state) => state.logado);
  const carregado = useImpressaoStore((state) => state.carregado);

  const carregarLogin = useImpressaoStore((state) => state.carregarLogin);

  const login = useImpressaoStore((state) => state.login)

  const id = login?.id; 

  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")

   useEffect(() => {
    if (logado) {
      carregarLogin(id)
    }
  }, [logado]);

  useEffect(() => {
    if (carregado) {
      navigation.navigate('AppInterno');
    }
  }, [carregado, navigation]);

  return(
    <ScrollView style={estilos.fundo}>
      <Text style={estilos.titulo}>
        Faça Login
      </Text>
      <View style={estilos.inputs}>
        <TextInput
          placeholder="Email: exemplo@gmail.com"
          value={email}
          onChangeText={setEmail}
          style={estilos.input}
        />

        <TextInput
          placeholder="Senha: senhaExemplo123"
          value={senha}
          onChangeText={setSenha}
          style={estilos.input}
        />
      </View>

      <TouchableOpacity 
        style={estilos.botaoEntrar}
       onPress={() => {
         fazerLogin(email, senha)
        }}

      >
        <Text style={estilos.textoEntrar}>Entrar</Text>
      </TouchableOpacity>

      <Text style={estilos.texto}>Ou</Text>

      <TouchableOpacity 
      style={estilos.botaoCadastrar}
      onPress={() => {navigation.navigate('Registro')}}
      >
        <Text style={estilos.textoEntrar}>Cadastrar-se</Text>
      </TouchableOpacity>
    </ScrollView>
  )


};

const estilos = StyleSheet.create({
  fundo:{
    backgroundColor: '#7cc4ff',
    width: width,
    height: height,
  },
  titulo:{
    fontSize: 30,
    textAlign: 'center',
    marginTop: 200,
  },
  inputs:{
    width: width-20,
    height: 200,
    justifyContent: 'center',
    borderRadius: 5,
    padding: 5,
    marginHorizontal: 'auto',
  },
  input:{
    textAlign: 'left',
    fontSize: 16,
    fontWeight: 'normal',
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 8,
    elevation: 5
  },
  botaoEntrar:{
    backgroundColor: 'white',
    width: width-100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2
  },
  textoEntrar:{
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  texto:{
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20,
    fontWeight: 'bold'
  },
  botaoCadastrar:{
    backgroundColor: 'white',
    width: width-100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2,
    marginTop: 20
  },
});
