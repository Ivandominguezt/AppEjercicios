import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
    <Text style={styles.titulo}>Unidad Educativa Técnico Salesiano</Text>
    <Text>¡Bienvenid@ a mi aplicacion!</Text>
    <Button title="Oferta Académica" onPress={() => Alert.alert('Esta es una oferta académica')}/>
    <Button title="Horarios" onPress={() => Alert.alert('Estos son los horarios')}/>
    <Button title="Contacto" onPress={() => Alert.alert('Esto es un contacto')}/>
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
