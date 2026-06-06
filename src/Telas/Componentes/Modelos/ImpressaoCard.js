import React from "react";

import { Text, TouchableOpacity, StyleSheet, Image, Dimensions } from "react-native";

import Detalhes from "./Detalhes";

const width = Dimensions.get('screen').width



export default function ImpressaoCard({item, navigation}){
  return(
    <TouchableOpacity style={estilos.card}
    onPress={() => {
      console.log(item.imagem)
      navigation.navigate('Detalhes', {item})
    }}
    >
      <Image 
      source={{uri: item.imagem}} 
      resizeMode="contain"
      style={estilos.imagem}
      />
    </TouchableOpacity>
  )
  
 
};



const estilos = StyleSheet.create({
  card:{
    width: width * 0.72,
    margin: 'auto',
    marginVertical: 30,

  },
  imagem:{
    height: width,
    borderRadius: 7,
    opacity: 0.9,
    elevation: 5
  }
})