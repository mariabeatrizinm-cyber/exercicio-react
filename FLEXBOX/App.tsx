import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';

export default function App() {
  const [direction, setDirection] = useState('row');
  const [justify, setJustify] = useState('center');

  const ControlButton = ({ label, value, current, setter }) => (
    <TouchableOpacity 
      style={[styles.button, current === value && styles.buttonActive]}
      onPress={() => setter(value)}
    >
      <Text style={[styles.buttonText, current === value && styles.buttonTextActive]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Flexbox Lab</Text>
        <Text style={styles.subtitulo}>Aprenda testando as propriedades</Text>
      </View>

      {/* O PALCO: Onde a mágica acontece */}
      <View style={[styles.container, { flexDirection: direction, justifyContent: justify }]}>
        <View style={[styles.caixa, { backgroundColor: '#FF595E' }]}><Text style={styles.caixaTexto}>1</Text></View>
        <View style={[styles.caixa, { backgroundColor: '#1982C4' }]}><Text style={styles.caixaTexto}>2</Text></View>
        <View style={[styles.caixa, { backgroundColor: '#8AC926' }]}><Text style={styles.caixaTexto}>3</Text></View>
      </View>

      {/* PAINEL DE CONTROLE */}
      <ScrollView style={styles.controls}>
        <Text style={styles.sectionTitle}>flexDirection ({direction})</Text>
        <View style={styles.buttonGroup}>
          <ControlButton label="Row" value="row" current={direction} setter={setDirection} />
          <ControlButton label="Column" value="column" current={direction} setter={setDirection} />
        </View>

        <Text style={styles.sectionTitle}>justifyContent ({justify})</Text>
        <View style={styles.buttonGroup}>
          <ControlButton label="Start" value="flex-start" current={justify} setter={setJustify} />
          <ControlButton label="Center" value="center" current={justify} setter={setJustify} />
          <ControlButton label="End" value="flex-end" current={justify} setter={setJustify} />
          <ControlButton label="Between" value="space-between" current={justify} setter={setJustify} />
          <ControlButton label="Around" value="space-around" current={justify} setter={setJustify} />
        </View>
      </ScrollView>
      
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#1A1A1A' },
  header: { padding: 20, alignItems: 'center' },
  titulo: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  subtitulo: { color: '#888', fontSize: 14 },
  
  container: {
    height: 300,
    margin: 15,
    borderRadius: 15,
    backgroundColor: '#2A2A2A',
    borderWidth: 2,
    borderColor: '#444',
    alignItems: 'center', 
    overflow: 'hidden',
  },
  
  caixa: {
    width: 60,
    height: 60,
    margin: 5,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  caixaTexto: { color: 'white', fontWeight: 'bold', fontSize: 18 },

  controls: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { color: '#FFCA3A', marginTop: 15, marginBottom: 10, fontWeight: '600' },
  buttonGroup: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#555',
  },
  buttonActive: { backgroundColor: '#FFCA3A', borderColor: '#FFCA3A' },
  buttonText: { color: '#CCC', fontSize: 12 },
  buttonTextActive: { color: '#000', fontWeight: 'bold' },
});