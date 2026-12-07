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

  return (
    <FlatList
      data={podcasts}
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
  );
}

const styles = StyleSheet.create({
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
