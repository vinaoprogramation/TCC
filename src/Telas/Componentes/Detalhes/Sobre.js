import React from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import Excluir from '../../Componentes/Modelos/Excluir';
import BotaoHome from '../Globais/BotaoHome';

const width = Dimensions.get('screen').width;

import useImpressaoStore from '../../../store/useImpressaoStore';

export default function Sobre({ item, navigation }) {
  const images = [
    require('../../../../assets/img1.jpg'),
    require('../../../../assets/img2.jpg'),
    require('../../../../assets/img3.jpg'),
  ];

  const login = useImpressaoStore((state) => state.login);


  return (
    <ScrollView style={estilos.view}>
      {/* O container do carrossel agora tem a largura total da tela */}
      <View style={estilos.containerCarrossel}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={true}
          alwaysBounceHorizontal={false}
          decelerationRate="fast"
          // O snap precisa ser o tamanho exato do item para o "page" funcionar corretamente
          snapToInterval={width}
        >
          {images.map((imgSource, index) => (
            <View key={index} style={estilos.limiteImagem}>
              <Image
                source={imgSource}
                style={estilos.imagem}
                resizeMode="contain" // Garante que a imagem inteira apareça sem cortes
              />
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={estilos.div}>
        <Text style={estilos.titulo}>{item.nome}</Text>
        <Text style={estilos.pedidos}>Quantidade de pedidos: 12</Text>
          <Text>{login.email}</Text>

      </View>

      <TouchableOpacity
        style={estilos.botaoCadastrar}
        onPress={() => { navigation.navigate('Registro') }}
      >
        <Text style={estilos.textoEntrar}>Encomendar</Text>
      </TouchableOpacity>

      <BotaoHome navigation={navigation} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  containerCarrossel: {
    width: width,
    height: 300, // Defina uma altura limite para o carrossel
    backgroundColor: '#cbe7ff', // Fundo preto ajuda a disfarçar barras se a imagem for vertical
    justifyContent: 'center',
    paddingVertical: 10
  },
  limiteImagem: {
    width: width, // Cada página do carrossel tem a largura exata da tela
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagem: {
    width: '100%', // Ocupa toda a largura do container
    height: '100%', // Ocupa a altura do container respeitando o "contain"
  },
  div: {
    padding: 10,

  },
  texto: {
    fontSize: 20,
    marginRight: 130,
    marginVertical: 3
  },
  titulo: {
    fontSize: 25,
    marginBottom: 10,
    textAlign: 'left',
    fontWeight: 'bold'
  },
  view: {
    backgroundColor: "#cbe7ff",

  },
    botaoCadastrar:{
    backgroundColor: 'white',
    width: width-100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2,
    marginTop: 20
  },
    textoEntrar:{
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  },

});
