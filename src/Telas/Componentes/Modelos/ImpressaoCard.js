import React from "react";

import { Text, TouchableOpacity, StyleSheet, Image } from "react-native";

import Detalhes from "./Detalhes";


export default function ImpressaoCard({item, navigation}){
  return(
    <TouchableOpacity style={estilos.card}
    onPress={() => {
      navigation.navigate('Detalhes', {item})
    }}
    >
      <Image 
      source={item.imagem} 
      resizeMode="cover"
      style={estilos.imagem}
      />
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
  imagem:{
    width: 'auto',
    height: 'auto'
  }
})