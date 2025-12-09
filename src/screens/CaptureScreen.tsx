import React from 'react';
import {StyleSheet, View} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {CameraView} from '../components/Camera/CameraView';
import {RootStackParamList} from '../navigation/AppNavigator';

type CaptureScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Capture'>;
};

export function CaptureScreen({navigation}: CaptureScreenProps) {
  const handleCapture = (imagePath: string) => {
    navigation.navigate('Results', {imagePath});
  };

  return (
    <View style={styles.container}>
      <CameraView onCapture={handleCapture} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
});
