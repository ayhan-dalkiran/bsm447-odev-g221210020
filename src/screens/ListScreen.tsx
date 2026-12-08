import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { fetchPodcasts } from '../api/podcasts';
import type { Podcast, RootStackParamList, TabParamList } from '../navigation/types';

// Liste is a tab, but it also needs to open Detay in the parent stack,
// so its props combine the tab props and the stack props.
type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Liste'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function ListScreen({ navigation }: Props) {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  async function loadPodcasts() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPodcasts();
      setPodcasts(data);
    } catch {
      setError('Bağlantı yok, veriler alınamadı.');
    } finally {
      setLoading(false);
    }
  }

  // Empty dependency array: fetch only once, when the screen first opens
  useEffect(() => {
    loadPodcasts();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Yükleniyor…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
        <Button title="Tekrar dene" onPress={loadPodcasts} />
      </View>
    );
  }

  // Computed on every render from podcasts + query, so it is never out of sync.
  // Plain toLowerCase(): the Turkish locale would turn "I" into "ı" and break English titles.
  const filtered = podcasts.filter((p) =>
    p.collectionName.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    // The search box sits outside the FlatList so it keeps focus while typing
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Podcast ara…"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        autoCapitalize="none"
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.collectionId)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() => navigation.navigate('Detay', { podcast: item })}
          >
            {item.artworkUrl100 ? (
              <Image source={{ uri: item.artworkUrl100 }} style={styles.artwork} />
            ) : (
              <View style={[styles.artwork, styles.placeholder]} />
            )}
            <View style={styles.texts}>
              <Text style={styles.title}>{item.collectionName}</Text>
              <Text style={styles.artist}>{item.artistName}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // fill the screen so the FlatList below can scroll
  },
  search: {
    margin: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  artwork: {
    width: 56,
    height: 56,
    borderRadius: 6,
  },
  placeholder: {
    backgroundColor: '#ccc',
  },
  texts: {
    flex: 1, // take the remaining width so long names wrap
    marginLeft: 12,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  artist: {
    color: 'gray',
    fontSize: 13,
    marginTop: 2,
  },
});
