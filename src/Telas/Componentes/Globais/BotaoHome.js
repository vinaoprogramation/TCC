import React from "react";

import { Image, StyleSheet, View, TouchableOpacity, Text, Dimensions} from "react-native";

import logo from "../../../../assets/home.png"

const height = Dimensions.get('screen').height

export default function BotaoHome({navigation}){
  return(
    <TouchableOpacity 
    style={estilos.fundo}
    onPress={() => {
      navigation.navigate('HomeScreen')
    }}
    >
      <Image
      source={logo}
      style={estilos.logo}
      />
      <Text style={estilos.texto}>Home</Text>
    </TouchableOpacity>
    
  )
}

const estilos  = StyleSheet.create({
  logo:{
    height: 30,
    width: 30,
  },
  fundo:{
    backgroundColor: 'white',
    position: 'absolute',
    width: 70,
    height: 70,
    marginTop: height-200,
    borderRadius: "100%",
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    backgroundColor: "rgb(223, 255, 255)",
    elevation: 5,
    display: 'flex',
    flexDirection: 'column',
    flexWrap: 'wrap'
  },
  texto:{
    textAlign: 'center',
    fontSize: 10,

  }
});