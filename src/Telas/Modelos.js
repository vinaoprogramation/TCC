import React from "react"

import { Text, StyleSheet, FlatList, View, TouchableOpacity, ScrollView, TextInput } from "react-native"

import { useState, useEffect } from "react";


export default function Modelos({ navigation, adicionarImpressoes }) {
    const [nome, setNome] = useState("");
    const [altura, setAltura] = useState("");
    const [largura, setLargura] = useState("");
    const [cores, setCores] = useState("");
    const [forma, setForma] = useState("");



    return (
        <ScrollView>
            <Text style={estilos.texto}>Modelos</Text>
            <TouchableOpacity style={estilos.botao}
                onPress={() => {
                    navigation.navigate('HomeScreen')
                }}
            >
                <Text style={estilos.texto}>Voltar</Text>
            </TouchableOpacity>




            <Text style={estilos.sobre}>Adicionar</Text>

            <View style={estilos.inputs}>
                <TextInput
                    placeholder="Nome"
                    value={nome}
                    onChangeText={setNome} //arrumar colocar o TEXT
                    style={estilos.input}
                />


                <TextInput
                    placeholder="Altura"
                    value={altura}
                    onChangeText={setAltura}//arrumar colocar o TEXT
                    keyboardType="numeric"
                    style={estilos.input}
                />

                <TextInput
                    placeholder="Largura"
                    value={largura}
                    onChangeText={setLargura}//arrumar colocar o TEXT
                    style={estilos.input}
                />
                <TextInput
                    placeholder="Cores"
                    value={cores}
                    onChangeText={setCores}//arrumar colocar o TEXT
                    style={estilos.input}
                />

                <TextInput
                    placeholder="Forma"
                    value={forma}
                    onChangeText={setForma} //arrumar colocar o TEXT
                    style={estilos.input}
                />

            </View>


            <TouchableOpacity
                style={estilos.botaoAdicionar}

                onPress={() => {
                    if ((nome && altura && largura && cores && forma) != "") {
                        const impressaoNova = { nome, altura: Number(altura), largura: Number(largura), cores, forma }
                        { adicionarImpressoes(impressaoNova) }
                        navigation.navigate('HomeScreen')
                    }
                    else {
                        alert("Faltam informações")
                    }

                }}>

                <Text style={estilos.textoAdiciona}>Adicionar</Text>
            </TouchableOpacity>


            <TouchableOpacity

                style={estilos.botaoVoltar}
                onPress={() => {
                    navigation.navigate('HomeScreen')
                }}>

                <Text style={estilos.textoVoltar}>Voltar</Text>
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