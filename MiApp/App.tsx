import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Presiona el botón para recibir un saludo</Text>
      <button title="Saludar" onPress={() => Alert.alert('Hola :D', 'Bienvenido a mi aplicación')}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    backgroundColor: '#FF0000',
    fontWeight: 'bold',
  },
});
