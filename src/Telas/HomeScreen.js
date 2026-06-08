import React from "react";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";
import useImpressaoStore from "../store/useImpressaoStore";

export default function HomeScreen({ navigation }) {

    const PuxaMenu = useImpressaoStore((state) => state.PuxaMenu)

    return <>
        <View style={estilos.fundo}> 
            <Text style={estilos.texto}>Bem-vindo à Home!</Text>
            <Text style={estilos.subtexto}>Arraste o dedo da esquerda para a direita para abrir o Menu.</Text>
            
            <TouchableOpacity 
                style={estilos.botao}
                onPress={() => {
                    navigation.navigate('Modelos')}
                }
            >
                <Text style={estilos.textoBotao}>Ver Modelos</Text>
            </TouchableOpacity>
            
            
        </View>
        <PuxaMenu/>
        </>;
}

const estilos = StyleSheet.create({
    fundo:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5'
    },
    texto: { fontSize: 24, fontWeight: 'bold' },
    subtexto: { fontSize: 14, color: '#666', marginTop: 10, textAlign: 'center', paddingHorizontal: 20 },
    botao: { backgroundColor: '#007bff', padding: 15, borderRadius: 8, marginTop: 20 },
    textoBotao: { color: 'white', fontWeight: 'bold' }
});
