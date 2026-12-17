import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Técnico Salesiano</Text>
      <Text>Bienvenido. Cuéntanos en qué te podemos ayudar hoy y te respondemos enseguida.</Text>
      <Button title="Oferta academica"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')} />
    </View>
  );
}