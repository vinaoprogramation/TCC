import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
// Importamos o container de scroll correto para funcionar com o Drawer
import { DrawerContentScrollView } from '@react-navigation/drawer'; 
import icone from '../../../../assets/account.png';

// Recebemos a propriedade "navigation" aqui nos parâmetros
export default function MenuLateral({ navigation }) { 
  return (
    <DrawerContentScrollView style={estilos.menu}>
      <Text style={estilos.titulo}>Menu</Text>
      
      <View style={estilos.links}>
        
        {/* Exemplo de botão para o Perfil */}
        <View style={estilos.div}>
          <TouchableOpacity 
            style={estilos.botao} 
            onPress={() => navigation.navigate('Perfil')}
          >
            <Text style={estilos.textoBotao}>Perfil</Text>
          </TouchableOpacity>
          <Image source={icone} style={estilos.imagem} />
        </View>

        {/* Exemplo de botão para os Modelos */}
        <View style={estilos.div}>
          <TouchableOpacity 
            style={estilos.botao} 
            onPress={() => navigation.navigate('Modelos')}
          >
            <Text style={estilos.textoBotao}>Modelos</Text>
          </TouchableOpacity>
          <Image source={icone} style={estilos.imagem} />
        </View>

        {/* Adicione os demais botões seguindo o mesmo padrão .navigate() */}

      </View>
    </DrawerContentScrollView>
  );
}

const estilos = StyleSheet.create({
  menu: { 
    backgroundColor: 'white' 
  },
  titulo: { 
    fontSize: 30, 
    marginTop: 30, 
    marginLeft: 20 
  },
  links: { 
    paddingVertical: 20, 
    marginBottom: 100 
  },
  botao: { 
    elevation: 5, 
    backgroundColor: 'white', 
    width: 200, 
    paddingVertical: 15, 
    borderRadius: 5, 
    borderColor: 'black', 
    marginVertical: 10 
  },
  textoBotao: { 
    textAlign: 'center', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  imagem: { 
    width: 60, 
    height: 60 
  },
  div: { 
    flexDirection: 'row', // Alinha texto e imagem lado a lado se desejar
    justifyContent: 'center', 
    alignItems: 'center' 
  },
});
