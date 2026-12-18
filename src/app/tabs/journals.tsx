import { ThemedText, ThemedView } from '@/components/themed';
import { StyleSheet } from 'react-native';

export default function Tab() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText variant="title">My Journals</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});