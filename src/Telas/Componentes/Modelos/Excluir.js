import React from "react";

import { Text,  StyleSheet, View, TouchableOpacity, TextInput, Alert } from "react-native";

import useImpressaoStore from "../../../store/useImpressaoStore";

export default function Excluir({id, navigation}){
  const deletarImpressoes = useImpressaoStore((state) => state.deletarImpressoes);
    return (
          <TouchableOpacity style={estilos.botaoAdicionar} 
          onPress={() => {
            deletarImpressoes(id),
            navigation.navigate('Modelos')
          }
          }
            >
            <Text style={estilos.textoBotao}>Excluir</Text>
          </TouchableOpacity>
      );
}



const estilos = StyleSheet.create({
    containerForm: { padding: 15, backgroundColor: '#f9f9f9', borderColor: '#ddd', alignItems: 'center', width: '70%', alignSelf: 'center', marginTop: 20, marginBottom: 20, borderWidth: 1, borderRadius: 5 },
    sobre: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: 'black' },
    inputs: { width: '90%' },
    input: { borderWidth: 1, borderColor: '#ccc', backgroundColor: '#fff', padding: 8, marginBottom: 8, borderRadius: 5, height: 40 },
    botaoAdicionar: { width: '95%', height: 45, backgroundColor: 'blue', borderRadius: 5, justifyContent: 'center', alignItems: 'center', marginTop: 5 },
    textoBotao: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  });
  
