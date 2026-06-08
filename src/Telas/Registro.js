import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Dimensions, ScrollView, Alert } from "react-native";

const width = Dimensions.get('screen').width;
const height = Dimensions.get('screen').height;

import useImpressaoStore from "../store/useImpressaoStore";

export default function Registro({ navigation }) {
  const cadastrarLogin = useImpressaoStore((state) => state.cadastrarLogin);
  const registrado = useImpressaoStore((state) => state.registrado);
  const fazerLogin = useImpressaoStore((state) => state.fazerLogin);
  const logado = useImpressaoStore((state) => state.logado);

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [valido, setValido] = useState(true);
  const [tamanho, setTamanho] = useState(true)

  const emailRegex = /^[a-z.]+@escola\.pr\.gov\.br$/;

  const validarSenha = (input) => {
    setSenha(input);
    if (input.length < 5){
      if (input.length === ""){
        setTamanho(true)
      }
      else{
        setTamanho(false)
      }
      
    } else{
      setTamanho(true)
    }
      
  };


  const validarEmail = (input) => {
    setEmail(input);
    if (input.trim() === "") {
      setValido(true);
    } else {
      setValido(emailRegex.test(input));
    }
  };

  useEffect(() => {
    if (registrado && email && senha) {
      fazerLogin(email, senha);
    }
  }, [registrado]);

  useEffect(() => {
    if (logado) {
      navigation.navigate('Nome');
    }
  }, [logado, navigation]);

  const verificaCadastro = () => {
    const emailLimpo = email.trim();
    const senhaLimpa = senha.trim();

    if (!emailLimpo || !senhaLimpa) {
      Alert.alert("Erro", "Por favor, preencha todos os campos.");
      return;
    }

    const formatoValido = emailRegex.test(emailLimpo);
    if (!formatoValido) {
      setValido(false);
      Alert.alert("Erro", "O formato do e-mail digitado não é válido.");
      return;
    }

    cadastrarLogin(emailLimpo, senhaLimpa);
  };

  return (
    <ScrollView style={estilos.fundo}>
      <Text style={estilos.titulo}>Se Cadastre</Text>

      <View style={estilos.inputs}>
        <TextInput
          placeholder="Email: exemplo@gmail.com"
          value={email}
          onChangeText={validarEmail}
          style={[estilos.input, !valido && estilos.inputErro]} // Adiciona borda vermelha se inválido
          keyboardType="email-address"
          keyboardAppearance="dark"
          autoCapitalize="none" // Evita que a primeira letra fique maiúscula automaticamente
          autoCorrect={false}
        />
        {!valido && <Text style={estilos.errorText}>Formato de e-mail inválido.</Text>}
        
        <TextInput
          placeholder="Senha: senhaExemplo123"
          value={senha}
          onChangeText={validarSenha}
          style={[estilos.input, !tamanho && estilos.inputErro]}
          secureTextEntry={true}
          keyboardAppearance="dark"
        />
        {!tamanho && <Text style={estilos.errorText}>A senha deve conter no mínimo 5 caracteres.</Text>}
      </View>

      <TouchableOpacity
        style={[estilos.botaoCadastrar, (!valido || !email || !senha) && estilos.botaoDesabilitado]}
        onPress={verificaCadastro}
        disabled={!valido} // Desabilita o clique se o formato estiver explicitamente errado
      >
        <Text style={estilos.textoEntrar}>Cadastrar-se</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    backgroundColor: '#7cc4ff',
    width: width,
    height: height,
  },
  titulo: {
    fontSize: 30,
    textAlign: 'center',
    marginTop: 200,
  },
  inputs: {
    width: width - 20,
    height: 200,
    justifyContent: 'center',
    borderRadius: 5,
    padding: 5,
    marginHorizontal: 'auto',
  },
  input: {
    textAlign: 'left',
    fontSize: 16,
    fontWeight: 'normal',
    paddingVertical: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    marginVertical: 8,
    elevation: 5,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  inputErro: {
    borderColor: 'red',
  },
  botaoCadastrar: {
    backgroundColor: 'white',
    width: width - 100,
    paddingVertical: 30,
    borderRadius: 10,
    marginHorizontal: 'auto',
    elevation: 2,
    marginTop: 20
  },
  botaoDesabilitado: {
    opacity: 0.6, // Dá um feedback visual de que o botão está bloqueado
  },
  textoEntrar: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  errorText: { 
    color: 'red', 
    marginTop: -4, 
    marginBottom: 4, 
    marginLeft: 15,
    fontSize: 14 
  },
});
