import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Nicolás Portilla</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Recordatorio"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}