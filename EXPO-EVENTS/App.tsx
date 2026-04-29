import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from "react-native";
import { helloDarthVader } from "./src/actions";

export default function App() {
  const [nome, setNome] = useState("");
  const [resposta, setResposta] = useState(""); // Novo estado para a mensagem

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>LADO SOMBRIO</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome..."
        value={nome}
        onChangeText={setNome}
      />

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => helloDarthVader(nome, setResposta)} // Passamos o setResposta aqui
      >
        <Text style={styles.buttonText}>INVOCAR</Text>
      </TouchableOpacity>

      {/* Exibição da resposta na tela em vez de Alert */}
      {resposta !== "" && (
        <View style={styles.boxResposta}>
          <Text style={styles.textoResposta}>{resposta}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: "#FFE81F",
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#13009f",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
  },
  boxResposta: {
    marginTop: 30,
    padding: 15,
    backgroundColor: "#222",
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#FFE81F",
    width: "100%",
  },
  textoResposta: {
    color: "#FFE81F",
    fontSize: 18,
    fontStyle: "italic",
    textAlign: "center",
  },
});