import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';



export default function App() {
  const [facing, setFacing] = useState<CameraType>('front');
  const [permissao, requestPermission] = useCameraPermissions();

  if (!permissao) {
    return <View />;
  }

  if (!permissao.granted) {

    return (
      <View style={styles.container}>
        <Text style={styles.messagem}>Precisamos da sua permissão para mostrar a câmera</Text>
        <Button onPress={requestPermission} title="Permitir" />
      </View>
    );
  }


  return (
      <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    borderWidth: 30, 
    borderColor: 'red', 
    borderStyle: 'solid',

  },
  messagem: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});