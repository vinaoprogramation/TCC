import React from "react";

import { View, StyleSheet, Text, ScrollView, TouchableOpacity } from "react-native";

import Excluir from "../../Componentes/Modelos/Excluir"

import Sobre from "../Detalhes/Sobre";
export default function Detalhes({route, navigation}){
    const {item} = route.params
    const id = item.id
    return<>
    <Sobre
    navigation={navigation}
    item={item}
    />
    </>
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