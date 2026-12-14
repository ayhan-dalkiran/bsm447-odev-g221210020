import { Alert, Linking, StyleSheet, Switch, Text, View } from 'react-native';

import { useSettings } from '../context/SettingsContext';

// Flaticon's free license requires this credit, with a link back to them
const ICON_CREDIT_URL = 'https://www.flaticon.com/free-icons/microphone';

export default function SettingsScreen() {
  const { loadOnScroll, setLoadOnScroll } = useSettings();

  function openIconCredit() {
    // openURL returns a Promise; catch it so a failure shows an alert instead of an unhandled rejection
    Linking.openURL(ICON_CREDIT_URL).catch(() => {
      Alert.alert('Bağlantı açılamadı');
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.settingRow}>
        <View style={styles.settingTexts}>
          <Text style={styles.label}>Kaydırınca yükle</Text>
          {/* The hint explains what the current value does */}
          <Text style={styles.hint}>
            {loadOnScroll
              ? 'Listenin sonuna gelince 10 kayıt daha eklenir'
              : '10 kayıt daha eklemek için "Daha fazla" düğmesi kullanılır'}
          </Text>
        </View>
        {/* onValueChange receives the new true/false value, which is passed straight to the context */}
        <Switch value={loadOnScroll} onValueChange={setLoadOnScroll} />
      </View>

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
  settingRow: {
    flexDirection: 'row', // texts on the left, switch on the right
    alignItems: 'center',
    marginBottom: 24,
  },
  settingTexts: {
    flex: 1, // take the remaining width so the hint wraps before the switch
    marginRight: 12,
  },
  label: {
    fontSize: 15,
    marginBottom: 2,
  },
  hint: {
    color: 'gray',
    fontSize: 13,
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
