import React from "react";

import { Text, TouchableOpacity, StyleSheet } from "react-native";

import Detalhes from "./Detalhes";


export default function ImpressaoCard({item, navigation}){
  return(
    <TouchableOpacity style={estilos.card}
    onPress={() => {
      navigation.navigate('Detalhes', {item})
    }}
    >
              <Text>Nome:{item.nome}</Text>
              <Text>Altura:{item.altura}</Text>
              <Text>Largura:{item.largura}</Text>
              <Text>Cores:{item.cores}</Text>
              <Text>Forma:{item.forma}</Text>
    </TouchableOpacity>
  )
  
 
};



const estilos = StyleSheet.create({
  card:{
    backgroundColor: 'white',
    width: 200,
    height: 'fitContent',
    boxSizing: 'border-box',
    marginHorizontal: 'auto',
    marginVertical: 10,
    elevation: 4,
    justifyContent: 'flexStart',
    alignItems: 'center',
    paddingVertical: 40,
    borderRadius: 5
  },
  texto:{
    fontSize: 15,
    color: 'black',
    textAlign: 'center',
  }
})