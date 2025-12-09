import React, {useEffect} from 'react';
import {StyleSheet, View, Text, ActivityIndicator} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {TextDisplay} from '../components/Results/TextDisplay';
import {ActionButtons} from '../components/Results/ActionButtons';
import {useOCR} from '../hooks/useOCR';
import {RootStackParamList} from '../navigation/AppNavigator';

type ResultsScreenProps = NativeStackScreenProps<RootStackParamList, 'Results'>;

export function ResultsScreen({route}: ResultsScreenProps) {
  const {imagePath} = route.params;
  const {result, isProcessing, error, processImage} = useOCR();

  useEffect(() => {
    processImage(imagePath);
  }, [imagePath, processImage]);

  if (isProcessing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Recognizing text...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextDisplay text={result?.text || ''} />
      {result?.text && <ActionButtons text={result.text} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
  },
});
