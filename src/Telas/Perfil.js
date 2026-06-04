import React from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView, View } from "react-native";


import useImpressaoStore from "../store/useImpressaoStore";

export default function Perfil({ navigation }) {
    const usuario = useImpressaoStore((state) => state.usuario)

    return (
        <ScrollView>
            <Text style={estilos.titulo}>Meu Perfil</Text>
            <View style={estilos.perfil}>
                <Text style={estilos.texto}>{usuario.email}</Text>
                <Text style={estilos.texto}>{usuario.id}</Text>
            </View>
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
        color: 'black',
    },
    titulo: {
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'black',
        marginTop: 100
    },
    perfil:{
        backgroundColor: "#d8b26b"
    }
})