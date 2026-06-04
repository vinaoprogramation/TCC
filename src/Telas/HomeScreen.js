import React from "react";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";

import Modelos from "./Modelos";

export default function HomeScreen({ navigation }) {
    return ( 
        <View style={estilos.fundo}> 
            <Modelos
            navigation={navigation}
            />
            
        </View>

    )
}

const estilos = StyleSheet.create({
    fundo:{
        width: '100%',
        height: '100%'
    }
})