import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

export default function Entrada() {

  
  return (
    <View>
      <TextInput 
      placeholder="Email" 
      value={email} 
      onChangeText={setEmail} 
      style={estilos.input} />
    </View>
    

  )
};