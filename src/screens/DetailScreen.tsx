import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useSaved } from '../context/SavedContext';
import type { RootStackParamList } from '../navigation/types';
import { timeAgo } from '../utils/timeAgo';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

// Shared colours: blue for both buttons, grey for secondary text and the info icons
const BLUE = '#007AFF';
const GREY = '#555';

export default function DetailScreen({ route }: Props) {
  // The record comes only from route.params
  const { podcast } = route.params;
  const { isSaved, toggleSaved } = useSaved();
  const saved = isSaved(podcast.collectionId);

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

      {/* Each info line is a row: icon on the left, text on the right */}
      <View style={styles.row}>
        <Ionicons name="pricetag-outline" size={18} color={GREY} />
        <Text style={styles.rowText}>Tür: {podcast.primaryGenreName}</Text>
      </View>
      <View style={styles.row}>
        <Ionicons name="list-outline" size={18} color={GREY} />
        <Text style={styles.rowText}>Bölüm sayısı: {podcast.trackCount}</Text>
      </View>
      <View style={styles.row}>
        <Ionicons name="time-outline" size={18} color={GREY} />
        <Text style={styles.rowText}>Son bölüm: {timeAgo(podcast.releaseDate)}</Text>
      </View>

      {/* Button can't show an icon, so these are Pressables styled as buttons.
          The style function makes a pressed button slightly see-through as feedback. */}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={openInApplePodcasts}
      >
        <Ionicons name="open-outline" size={20} color="white" />
        <Text style={styles.buttonText}>Apple Podcasts'ta aç</Text>
      </Pressable>
      {/* The icon and text follow the saved state, so they switch right after a press */}
      <Pressable
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        onPress={() => toggleSaved(podcast)}
      >
        <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={20} color="white" />
        <Text style={styles.buttonText}>{saved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}</Text>
      </Pressable>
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
    color: GREY,
    textAlign: 'center',
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row', // icon and text side by side
    alignItems: 'center', // icon vertically centred on the text
    marginBottom: 8,
  },
  rowText: {
    fontSize: 16,
    marginLeft: 6,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BLUE,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 8,
  },
});
