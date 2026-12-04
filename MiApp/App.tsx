import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MI PERFIL</Text>
      <Text>Nombre: Ivan Dominguez</Text>
      <Text>Curso: Segundo BGU</Text>
      <Text>Especialidad: Desarrollo de Software</Text>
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
