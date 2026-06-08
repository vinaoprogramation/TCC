import React from "react";

import { Image, StyleSheet, View, TouchableOpacity, Text, Dimensions } from "react-native";

const height = Dimensions.get('screen').height

import seta from "../../../../assets/arrow.png"



export default function PuxaMenu() {
    return (
        <View style={estilos.fundo}>
            <Image
                source={seta}
                style={estilos.logo}
            />
        </View>
    )
};

const estilos = StyleSheet.create({
    logo: {
        height: 50,
        width: 50,
    },
    fundo: {
        position: 'absolute',
        marginTop: height/2-30,  
        backgroundColor: (0,0,0,0),
        
    },

});