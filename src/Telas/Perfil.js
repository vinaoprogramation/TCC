import React from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function Perfil({ navigation, route }) {
    return (
        <ScrollView>
            <Text style={estilos.texto}>Meu Perfil</Text>
            <TouchableOpacity style={estilos.botao}
                onPress={() => {
                    navigation.navigate('HomeScreen')
                }}
            >
                <Text style={estilos.texto}>Voltar</Text>
            </TouchableOpacity>
        </ScrollView>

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