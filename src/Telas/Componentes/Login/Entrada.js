import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";


export default function Entrada() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

 

  const tratamentoDeDados = () => {
    if (!email.trim() || !senha.trim()) {
      Alert.alert("Erro", "Faltam informações.");
      return;
    }


    const loginNovo = {
      email,
      senha
    }

    adicionarLogins(loginNovo);

    setEmail = ('');
    setSenha = ('')
  }

  return (


    <View style={estilos.containerForm}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={estilos.input} />

      <TextInput
        placeholder="Email"
        value={senha}
        onChangeText={setSenha}
        style={estilos.input} />

      <TouchableOpacity
        onPress={() => {
          tratamentoDeDados(),
          navigation.navigate('HomeScreen', {loginNovo})
        }}
        style={estilos.botaoAdicionar}
      >
        <Text>Registrar</Text>
      </TouchableOpacity>
    </View>


  )
};


const estilos = StyleSheet.create({
  containerForm: { padding: 15, backgroundColor: '#f9f9f9', borderColor: '#ddd', alignItems: 'center', width: '70%', alignSelf: 'center', marginTop: 20, marginBottom: 20, borderWidth: 1, borderRadius: 5 },
  sobre: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: 'black' },
  inputs: { width: '90%' },
  input: { borderWidth: 1, borderColor: '#ccc', backgroundColor: '#fff', padding: 8, marginBottom: 8, borderRadius: 5, height: 40 },
  botaoAdicionar: { width: '95%', height: 45, backgroundColor: 'blue', borderRadius: 5, justifyContent: 'center', alignItems: 'center', marginTop: 5 },
  textoBotao: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
