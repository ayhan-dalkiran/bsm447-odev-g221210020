import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Button, Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useSaved } from '../context/SavedContext';
import type { RootStackParamList } from '../navigation/types';
import { timeAgo } from '../utils/timeAgo';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

export default function DetailScreen({ route }: Props) {
  // The record comes only from route.params
  const { podcast } = route.params;
  const { isSaved, toggleSaved } = useSaved();

  // The 100x100 image is blurry when enlarged, so ask the API for the 600x600 version
  const artworkUrl = podcast.artworkUrl100.replace('100x100bb', '600x600bb');

  function openInApplePodcasts() {
    // openURL returns a Promise; catch it so a failure shows an alert instead of an unhandled rejection
    Linking.openURL(podcast.collectionViewUrl).catch(() => {
      Alert.alert('Bağlantı açılamadı');
    });
  }

  return (
    // ScrollView so the content can scroll on small screens
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: artworkUrl }} style={styles.artwork} />
      <Text style={styles.title}>{podcast.collectionName}</Text>
      <Text style={styles.artist}>{podcast.artistName}</Text>

      <Text style={styles.row}>Tür: {podcast.primaryGenreName}</Text>
      <Text style={styles.row}>Bölüm sayısı: {podcast.trackCount}</Text>
      <Text style={styles.row}>Son bölüm: {timeAgo(podcast.releaseDate)}</Text>

      {/* Button has no style prop, so a View adds the space above it */}
      <View style={styles.button}>
        <Button title="Apple Podcasts'ta aç" onPress={openInApplePodcasts} />
      </View>
      {/* The title follows the saved state, so it switches right after a press */}
      <View style={styles.button}>
        <Button
          title={isSaved(podcast.collectionId) ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
          onPress={() => toggleSaved(podcast)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  artwork: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  artist: {
    color: '#555',
    textAlign: 'center',
    marginBottom: 16,
  },
  row: {
    fontSize: 16,
    marginBottom: 8,
  },
  button: {
    marginTop: 16,
  },
});
