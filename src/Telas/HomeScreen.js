import React from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function HomeScreen({ navigation, route }) {
    const {login} = route.params
    return ( 
        <ScrollView>
            <Text style={{marginTop: 30, fontSize: 30, textAlign: 'center', marginBottom: 10}}>
                3DI School
            </Text>
            <TouchableOpacity style={estilos.botao}
                onPress={() => {
                    navigation.navigate('Modelos')
                }}
            >
                <Text style={estilos.texto}>Modelos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.botao}
                onPress={() => {
                    navigation.navigate('Login')
                }}
            >
                <Text style={estilos.texto}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.botao}
                onPress={() => {
                    navigation.navigate('Perfil')
                }}
            >

                <Text>
                    {login}
                </Text>
                <Text style={estilos.texto}>Meu perfil</Text>
            </TouchableOpacity>
        </ScrollView>

    )
}

const estilos = StyleSheet.create({
    botao: {
        width: 200,
        height: 100,
        backgroundColor: 'lightgreen',
        borderRadius: 10,
        display: 'flex',
        justifyContent: 'center',
        marginHorizontal: 'auto',
        marginVertical: 20
    },
    texto: {
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center',

    }
})