import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
    <Text style={styles.titulo}>Mi agenda</Text>
    <Text>Iván Dominguez</Text>
    <Button title="Clases" onPress={() => Alert.alert('Estas son mis clases')}/>
    <Button title="Actividades" onPress={() => Alert.alert('Estas son mis actividades')}/>
    <Button title="Recordatorios" onPress={() => Alert.alert('Este es un recordatorio personal')}/>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
});
