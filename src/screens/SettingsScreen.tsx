import { Alert, Linking, StyleSheet, Text, View } from 'react-native';

// Flaticon's free license requires this credit, with a link back to them
const ICON_CREDIT_URL = 'https://www.flaticon.com/free-icons/microphone';

export default function SettingsScreen() {
  function openIconCredit() {
    // openURL returns a Promise; catch it so a failure shows an alert instead of an unhandled rejection
    Linking.openURL(ICON_CREDIT_URL).catch(() => {
      Alert.alert('Bağlantı açılamadı');
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Kaynaklar</Text>
      <Text style={styles.line}>Podcast verileri: iTunes Search API (Apple)</Text>
      <Text style={styles.line}>Simgeler: Ionicons (@expo/vector-icons)</Text>
      {/* Text has its own onPress, so the credit can be tapped like a link */}
      <Text style={[styles.line, styles.link]} onPress={openIconCredit}>
        Uygulama simgesi: Microphone icons created by Magnific - Flaticon
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'gray',
    marginBottom: 8,
  },
  line: {
    fontSize: 15,
    marginBottom: 8,
  },
  link: {
    color: '#007AFF',
    textDecorationLine: 'underline',
  },
});
