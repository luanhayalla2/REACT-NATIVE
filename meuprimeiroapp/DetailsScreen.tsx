import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

export default function DetailsScreen({ navigation }: { navigation: NavigationProp<any> }) {
  const [counter, setCounter] = useState(0);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="information-circle" size={48} color="#007AFF" style={styles.icon} />
        <ThemedText type="title" style={styles.title}>Detalhes do Item</ThemedText>
      </View>
      <View style={styles.content}>
        <ThemedText style={styles.description}>
          Aqui você pode ver informações detalhadas sobre o item selecionado. 
          Adicione mais conteúdo conforme necessário.
        </ThemedText>
        <View style={styles.details}>
          <ThemedText style={styles.detailItem}>• Nome: Item Exemplo</ThemedText>
          <ThemedText style={styles.detailItem}>• Descrição: Descrição detalhada</ThemedText>
          <ThemedText style={styles.detailItem}>• Preço: R$ 99,99</ThemedText>
          <ThemedText style={styles.detailItem}>• Quantidade: {counter}</ThemedText>
        </View>
        <View style={styles.counter}>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setCounter(counter - 1)}
          >
            <Ionicons name="remove" size={24} color="white" />
          </TouchableOpacity>
          <ThemedText style={styles.counterText}>{counter}</ThemedText>
          <TouchableOpacity
            style={styles.counterButton}
            onPress={() => setCounter(counter + 1)}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
        activeOpacity={0.8}
      >
        <Ionicons name="arrow-back" size={20} color="white" style={styles.buttonIcon} />
        <ThemedText style={styles.buttonText}>Voltar</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f8ff', // Light blue background
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  icon: {
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
  },
  content: {
    alignItems: 'center',
    marginBottom: 40,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
    lineHeight: 24,
  },
  details: {
    alignSelf: 'stretch',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  detailItem: {
    fontSize: 16,
    marginBottom: 10,
    color: '#444',
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButton: {
    backgroundColor: '#007AFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  counterText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 50,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonIcon: {
    marginRight: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});