import React, { useState } from 'react';
import { StyleSheet, View, Image, TouchableOpacity, StatusBar } from 'react-native';

import symbolOn from './assets/pictures/symbol-on.png';
import symbolOff from './assets/pictures/symbol-off.png';

export default function App() {
  const [isActive, setIsActive] = useState(false);

  // Simplificando a troca de estado
  function handleSymbol() {
    setIsActive(prev => !prev);
  }

  return (
    <View style={[styles.container, isActive ? styles.containerOn : styles.containerOff]}>
      {/* Ajusta a cor dos ícones da bateria/hora do celular conforme o fundo */}
      <StatusBar barStyle={isActive ? "light-content" : "dark-content"} />

      <TouchableOpacity 
        onPress={handleSymbol} 
        activeOpacity={0.8} // Adiciona um feedback visual suave ao clicar
      >
        <Image 
          source={isActive ? symbolOn : symbolOff}
          style={styles.logo}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerOn: {
    backgroundColor: '#000', // Preto para destacar o "Lanterna Verde"
  },
  containerOff: {
    backgroundColor: '#FFF',
  },
  logo: {
    width: 200, // Definir um tamanho fixo ajuda a manter o layout estável
    height: 200,
  }
});