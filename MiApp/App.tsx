import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
    <Text style={styles.titulo}>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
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
