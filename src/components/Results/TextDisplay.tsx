import React from 'react';
import {StyleSheet, View, Text, ScrollView} from 'react-native';

interface TextDisplayProps {
  text: string;
}

export function TextDisplay({text}: TextDisplayProps) {
  if (!text) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No text recognized</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.text} selectable>
        {text}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
