import React from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Entrada from "./Componentes/Login/Entrada";

export default function Login() {
    return (
        <Entrada/>
    )
}

const estilos = StyleSheet.create({
    botao: {
        width: 200,
        height: 100,
        backgroundColor: 'red',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        margin: 'auto'
    },
    texto: {
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'black'
    }
})