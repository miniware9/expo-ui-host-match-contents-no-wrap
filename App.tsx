import { Button, Host } from '@expo/ui';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

// Wider than the 200-point boxes below, as a short label becomes at a large
// text size.
const LONG_LABEL = 'A label longer than the box is wide';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.heading}>1. React Native Text wraps inside the box</Text>
      <View style={styles.box}>
        <Text>{LONG_LABEL}</Text>
      </View>

      <Text style={styles.heading}>2. Host matchContents: the button runs past the box</Text>
      <View style={styles.box}>
        <Host matchContents>
          <Button label={LONG_LABEL} />
        </Host>
      </View>

      <Text style={styles.heading}>3. Host matchContents vertical only, long label</Text>
      <View style={styles.box}>
        <Host matchContents={{ vertical: true }}>
          <Button label={LONG_LABEL} />
        </Host>
      </View>

      <Text style={styles.heading}>4. Host matchContents vertical only, short label</Text>
      <View style={styles.box}>
        <Host matchContents={{ vertical: true }}>
          <Button label="OK" />
        </Host>
      </View>

      <Text style={styles.heading}>5. Host matchContents vertical only, two in a row</Text>
      <View style={[styles.box, styles.row]}>
        <Host matchContents={{ vertical: true }}>
          <Button label="OK" />
        </Host>
        <Host matchContents={{ vertical: true }}>
          <Button label="Cancel" />
        </Host>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 24,
    paddingTop: 80,
    gap: 12,
  },
  heading: {
    fontWeight: 'bold',
    marginTop: 12,
  },
  box: {
    width: 200,
    borderWidth: 1,
    borderColor: 'red',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
});
