import React, {useState} from 'react';
import {StyleSheet, View, TouchableOpacity, Text, Alert} from 'react-native';
import {copyToClipboard, shareText, shareAsFile} from '../../services/share';
import {saveTextToFile} from '../../services/storage';

interface ActionButtonsProps {
  text: string;
}

export function ActionButtons({text}: ActionButtonsProps) {
  const [isSaving, setIsSaving] = useState(false);

  const handleCopy = async () => {
    try {
      await copyToClipboard(text);
      Alert.alert('Copied', 'Text copied to clipboard');
    } catch {
      Alert.alert('Error', 'Failed to copy text');
    }
  };

  const handleShare = async () => {
    try {
      await shareText(text);
    } catch (error) {
      // User cancelled or share failed silently
    }
  };

  const handleShareAsFile = async () => {
    try {
      await shareAsFile(text);
    } catch (error) {
      // User cancelled or share failed silently
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const filePath = await saveTextToFile(text);
      Alert.alert('Saved', `File saved to:\n${filePath}`);
    } catch {
      Alert.alert('Error', 'Failed to save file');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleCopy}>
        <Text style={styles.buttonText}>Copy</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleShare}>
        <Text style={styles.buttonText}>Share</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleShareAsFile}>
        <Text style={styles.buttonText}>Share File</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, isSaving && styles.buttonDisabled]}
        onPress={handleSave}
        disabled={isSaving}>
        <Text style={styles.buttonText}>{isSaving ? 'Saving...' : 'Save'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    gap: 8,
  },
  button: {
    flex: 1,
    minWidth: 80,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
