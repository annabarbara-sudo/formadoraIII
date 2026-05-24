import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User
} from 'firebase/auth';

import { auth } from './firebaseConfig';

export default function App() {

  const [email, setEmail] = useState<string>('');
  const [senha, setSenha] = useState<string>('');
  const [usuario, setUsuario] = useState<User | null>(null);

  async function cadastrar() {

    try {

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          senha
        );

      alert('Conta criada com sucesso!');

      setUsuario(userCredential.user);

    } catch (error: any) {

      alert(error.message);

    }

  }

  async function login() {

    try {

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          senha
        );

      setUsuario(userCredential.user);

    } catch (error: any) {

      alert(error.message);

    }

  }

  async function sair() {

    await signOut(auth);

    setUsuario(null);

  }

  if (usuario) {

    return (

      <View style={styles.container}>

        <Text style={styles.titulo}>
          Usuário Logado
        </Text>

        <Text style={styles.email}>
          {usuario.email}
        </Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={sair}
        >

          <Text style={styles.textoBotao}>
            Sair
          </Text>

        </TouchableOpacity>

      </View>

    );

  }

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>
        Login Firebase
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={login}
      >

        <Text style={styles.textoBotao}>
          Entrar
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoCadastro}
        onPress={cadastrar}
      >

        <Text style={styles.textoBotao}>
          Criar Conta
        </Text>

      </TouchableOpacity>

    </View>

  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff'
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center'
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15
  },

  botao: {
    backgroundColor: 'green',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10
  },

  botaoCadastro: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center'
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16
  },

  email: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 18
  }

});