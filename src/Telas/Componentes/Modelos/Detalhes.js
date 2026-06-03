import React from "react";

import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";

import Excluir from "../../Componentes/Modelos/Excluir"


export default function Detalhes({route, navigation}){
    const {item} = route.params
    const id = item.id
    return(
        <ScrollView style={estilos.view}>
            <View style={estilos.div}>
                <Text style={estilos.texto}>{item.nome}</Text>
                <Text style={estilos.texto}>{item.cores}</Text>
                <Text style={estilos.texto}>{item.forma}</Text>
                <Excluir
                      id={id}
                      navigation={navigation}
                />  
            </View>

            <TouchableOpacity
            onPress={() => {
                navigation.navigate('Modelos')
            }}
            style={estilos.botao}
            >
                <Text style={estilos.texto}>Voltar</Text>
            </TouchableOpacity>
        </ScrollView>
    )
};

const estilos = StyleSheet.create({
    texto:{
        color: 'black',
        fontSize: 20,
        textAlign: 'center'
    },
    view:{
        flex:1,
        backgroundColor:'lightgreen'
    },
    div:{
        backgroundColor: 'white',
        width: 200,
        height: 200,
        marginTop: 200,
        marginHorizontal: 'auto'
    },
    botao: {
        width: 200,
        height: 100,
        backgroundColor: 'white',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        margin: 'auto',
        marginTop: 50
      },
});