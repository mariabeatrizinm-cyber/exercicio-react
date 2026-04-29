import React, { useState, useEffect } from 'react';
import { 
  Alert, 
  Image, 
  TextInput, 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Switch, 
  SafeAreaView, 
  TouchableOpacity,
  Vibration 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import imgSuper from './assets/super.png';

export default function App() {
  const [emergencia, setEmergencia] = useState('');
  const [prioridadeAlta, setPrioridadeAlta] = useState(false);
  const [statusResgate, setStatusResgate] = useState('Aguardando Chamado');
  const [distancia, setDistancia] = useState(100);
  const [chamadoAtivo, setChamadoAtivo] = useState(false);

  useEffect(() => {
    let intervalo;
    if (chamadoAtivo && distancia > 0) {
      intervalo = setInterval(() => {
        setDistancia((prev) => (prev > 0 ? prev - 10 : 0));
      }, 1000);
    }
    return () => clearInterval(intervalo);
  }, [chamadoAtivo, distancia]);

  const toggleCriptonita = (valor) => {
    setPrioridadeAlta(valor);
    if (valor) {
      Vibration.vibrate(200);
    }
  };

  const enviarChamado = () => {
    if (emergencia.trim() === '') {
      Alert.alert("Atenção", "Descreva o problema para o Superman!");
      return;
    }
    setChamadoAtivo(true);
    setStatusResgate('Super-Homem a caminho!');
    setDistancia(prioridadeAlta ? 40 : 100);
    Alert.alert("Sinal Enviado!", "O sinal foi projetado nos céus de Metrópolis!");
  };

  const cancelarChamado = () => {
    setChamadoAtivo(false);
    setStatusResgate('Aguardando Chamado');
    setDistancia(100);
    setEmergencia('');
    setPrioridadeAlta(false);
    Alert.alert("Cancelado", "A situação foi controlada.");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Logo do Superman */}
        <View style={styles.iconWrapper}>
          <Image 
            source={imgSuper} 
            style={styles.mainIcon} 
            resizeMode="contain" 
          />
        </View>

        <Text style={styles.tituloApp}>SUPERMAN HELP DESK</Text>

        {/* Card de Status Dinâmico */}
        <View style={[styles.cardStatus, { borderLeftColor: distancia === 0 ? '#2ecc71' : '#f1c40f' }]}>
          <Text style={styles.labelStatus}>STATUS DO RESGATE:</Text>
          <Text style={[styles.statusText, { color: distancia === 0 ? '#2ecc71' : '#2c3e50' }]}>
            {distancia === 0 ? '🦸‍♂️ Herói no Local!' : statusResgate}
          </Text>
          {chamadoAtivo && (
            <View style={styles.progressoContainer}>
              <Text style={styles.distanciaText}>Distância: {distancia}km</Text>
              <View style={styles.barraFundo}>
                <View style={[styles.barraProgresso, { width: `${100 - distancia}%` }]} />
              </View>
            </View>
          )}
        </View>

        {/* Formulário */}
        <View style={styles.form}>
          <Text style={styles.labelForm}>QUAL A EMERGÊNCIA?</Text>
          <TextInput
            style={styles.input}
            onChangeText={setEmergencia} 
            placeholder='Ex: Vilão atacando a ponte...'
            value={emergencia}
            multiline
            placeholderTextColor="#999"
          />

          <View style={styles.switchContainer}>
            <Text style={styles.labelForm}>RISCO DE CRIPTONITA NO LOCAL?</Text>
            <Switch 
              trackColor={{ false: "#34495e", true: "#e63946" }}
              thumbColor={prioridadeAlta ? "#f1c40f" : "#f4f3f4"}
              onValueChange={toggleCriptonita}
              value={prioridadeAlta}
            />
          </View>

          {/* Alerta de Criptonita Dinâmico */}
          {prioridadeAlta && (
            <View style={styles.alertaCriptonita}>
              <Text style={styles.textoAlerta}>
                AVISO - Radiação detectada! Superman usará o traje de chumbo. O tempo de resposta foi priorizado!
              </Text>
            </View>
          )}

          <TouchableOpacity 
            style={[styles.btnSinal, { backgroundColor: prioridadeAlta ? '#d63031' : '#f1c40f' }]}
            onPress={enviarChamado}
            activeOpacity={0.8}
          >
            <Text style={[styles.textoBotao, { color: prioridadeAlta ? '#fff' : '#001f3f' }]}>
              DISPARAR SINAL DE SOCORRO
            </Text>
          </TouchableOpacity>

          {chamadoAtivo && (
            <TouchableOpacity style={styles.btnCancel} onPress={cancelarChamado}>
              <Text style={styles.cancelText}>CANCELAR CHAMADO</Text>
            </TouchableOpacity>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { 
    flex: 1, 
    backgroundColor: '#001f3f' 
  },
  scrollContent: { 
    padding: 25, 
    alignItems: 'center' 
  },
  iconWrapper: {
    backgroundColor: '#fff',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    borderWidth: 4,
    borderColor: '#e63946'
  },
  mainIcon: { 
    width: 90, 
    height: 90 
  },
  tituloApp: {
    fontSize: 20,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 25,
    letterSpacing: 2
  },
  cardStatus: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 10,
    marginBottom: 25,
    elevation: 5
  },
  labelStatus: { 
    fontSize: 11, 
    fontWeight: 'bold', 
    color: '#7f8c8d' 
  },
  statusText: { 
    fontSize: 20, 
    fontWeight: '900', 
    marginVertical: 5 
  },
  distanciaText: { 
    fontSize: 13, 
    color: '#34495e', 
    fontWeight: 'bold',
    marginBottom: 5
  },
  progressoContainer: {
    marginTop: 10
  },
  barraFundo: {
    height: 10,
    backgroundColor: '#dfe6e9',
    borderRadius: 5,
    overflow: 'hidden'
  },
  barraProgresso: {
    height: '100%',
    backgroundColor: '#e63946'
  },
  form: {
    width: '100%'
  },
  labelForm: { 
    fontSize: 13, 
    fontWeight: 'bold', 
    marginBottom: 8, 
    color: '#fff'
  },
  input: {
    width: '100%',
    height: 100,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    textAlignVertical: 'top',
    fontSize: 16,
    marginBottom: 5
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15
  },
  alertaCriptonita: {
    backgroundColor: 'rgba(230, 57, 70, 0.2)',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e63946',
    marginBottom: 20
  },
  textoAlerta: {
    color: '#ff7675',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 18
  },
  btnSinal: {
    width: '100%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    elevation: 5
  },
  textoBotao: { 
    fontWeight: '900', 
    fontSize: 16
  },
  btnCancel: { 
    marginTop: 20, 
    alignItems: 'center',
    padding: 10
  },
  cancelText: { 
    color: '#ff7675', 
    fontWeight: 'bold',
    textDecorationLine: 'underline'
  }
});