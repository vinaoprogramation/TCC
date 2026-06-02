import React, { useEffect } from "react";
import { FlatList, Text, View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";


import Adicionar from "./Adicionar";
import Excluir from "./Excluir";
import ImpressaoCard from "./ImpressaoCard";


const width = Dimensions.get('screen').width
const height = Dimensions.get('screen').height

export default function ListaImpressoes({ impressoes, logins, adicionarImpressoes, deletarImpressoes, navigation, setImpressoes }) {
  
  const rodape = () => (
    <View>
      <Text style={estilos.texto}>{JSON.stringify(logins)}</Text>
      
      <Adicionar 
        adicionarImpressoes={adicionarImpressoes} 
        setImpressoes={setImpressoes} 
      />

      <Excluir
      deletarImpressoes={deletarImpressoes}
      />
      
      <TouchableOpacity style={estilos.botao} onPress={() => navigation.navigate('HomeScreen')}>
        <Text style={estilos.texto}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={estilos.container}>
      <FlatList
        style={estilos.lista}
        data={impressoes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ImpressaoCard item={item} navigation={navigation} />
        )}
        ListFooterComponent={rodape}
      />


    </View>


  )
};

const estilos = StyleSheet.create({
  container: {
    flex: 1
  },
  lista: {
    backgroundColor: 'lightgreen',
    flex: 1,


  },
  botao: {
    width: 200,
    height: 100,
    backgroundColor: 'red',
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    margin: 'auto',
    marginBottom: 50
  },
  texto: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'black'
  }
});