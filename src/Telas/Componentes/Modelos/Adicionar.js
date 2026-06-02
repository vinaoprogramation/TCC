import React, { useState } from "react";
import { Text, StyleSheet, View, TouchableOpacity, TextInput } from "react-native";

export default function Adicionar({ adicionar, navigation }) {
  const [nome, setNome] = useState("");
  const [altura, setAltura] = useState("");
  const [largura, setLargura] = useState("");
  const [cores, setCores] = useState("");
  const [forma, setForma] = useState("");

  const lidarComAdicionar = () => {
    // Validação correta campo por campo
    if (nome && altura && largura && cores && forma) {
      const impressaoNova = {
        id: Date.now().toString(), // ID único essencial para a FlatList
        nome,
        altura: Number(altura),
        largura: Number(largura),
        cores,
        forma
      };
      adicionar(impressaoNova);
      // Se você quer apenas adicionar sem mudar de tela, comente a linha abaixo:
      navigation.navigate('HomeScreen');
    } else {
      alert("Faltam informações");
    }
  };

  return (
    <View style={estilos.containerForm}>
      <Text style={estilos.sobre}>Adicionar Novo Item</Text>

      <View style={estilos.inputs}>
        <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={estilos.input} />
        <TextInput placeholder="Altura" value={altura} onChangeText={setAltura} keyboardType="numeric" style={estilos.input} />
        <TextInput placeholder="Largura" value={largura} onChangeText={setLargura} keyboardType="numeric" style={estilos.input} />
        <TextInput placeholder="Cores" value={cores} onChangeText={setCores} style={estilos.input} />
        <TextInput placeholder="Forma" value={forma} onChangeText={setForma} style={estilos.input} />
      </View>

      <TouchableOpacity style={estilos.botaoAdicionar}
        onPress={() => {
          if ((nome && altura && largura && cores && forma) != "") {
            const impressaoNova = { nome, altura: Number(altura), largura: Number(largura), cores, forma }
            { adicionar(impressaoNova) }
          }
          else {
            alert("Faltam informações")
          }
        }}>
        <Text style={estilos.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

    </View>
    
  );
}

const estilos = StyleSheet.create({
  containerForm: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderColor: '#ddd',
    alignItems: 'center', // Alinha os filhos ao centro de forma nativa,
    width: '70%',
    marginHorizontal: 'auto',
    marginTop: 20,
    marginBottom: 20
  },
  sobre: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'black'
  },
  inputs: {
    width: '90%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
    padding: 8,
    marginBottom: 8,
    borderRadius: 5,
    height: 40
  },
  botaoAdicionar: {
    width: '95%',
    height: 45,
    backgroundColor: 'blue',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5
  },
  textoBotao: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  },

});