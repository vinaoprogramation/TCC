import React from "react";
import { Text, TouchableOpacity, StyleSheet, ScrollView, View, Image, Button } from "react-native";
import { useState, useEffect } from "react";
import * as ImagePicker from 'expo-image-picker';


import useImpressaoStore from "../store/useImpressaoStore";

export default function Perfil({ navigation }) {
    const login = useImpressaoStore((state) => state.login)
    const usuario = useImpressaoStore((state) => state.usuario)
    const PuxaMenu = useImpressaoStore((state) => state.PuxaMenu)

    const [imagem, setImagem] = useState(null);

    const pegarImagem = async () => {
        // Solicita permissão para acessar a galeria (necessário no iOS)
        const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (permissao.granted === false) {
            alert('É necessário permitir o acesso à galeria!');
            return;
        }

        // Abre a galeria de imagens
        let resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'], // Restringe apenas para imagens
            allowsEditing: true,    // Permite que o usuário corte/ajuste a imagem
            aspect: [4, 3],         // Proporção de corte
            quality: 1,             // Qualidade da imagem (de 0 a 1)
        });

        // Se o usuário selecionou uma imagem, atualiza o estado
        if (!resultado.canceled) {
            setImagem(resultado.assets[0].uri);
        }
    };

    return (
        <ScrollView>
            <Text style={estilos.titulo}>Perfil</Text>
            <Button title="Selecionar imagem da Galeria" onPress={pegarImagem} />
            {imagem && <Image source={{ uri: imagem }} style={estilos.imagem} />}
            <Text>{login.nome}</Text>
            <Text>{login.email}</Text>
            <Text>{login.senha}</Text>
            <PuxaMenu/>
        </ScrollView>

    )
}

const estilos = StyleSheet.create({
    titulo: {
        fontSize: 25,
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'black',
        marginTop: 80
    },
    imagem: {
    width: 100,
    height: 100,
    marginTop: 20,
    borderRadius: 100,
    marginHorizontal: 'auto',
  },

})