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
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { fetchPodcasts } from '../api/podcasts';
import { useSettings } from '../context/SettingsContext';
import type { Podcast, RootStackParamList, TabParamList } from '../navigation/types';

// Rule 6: show the list 10 records at a time
const PAGE_SIZE = 10;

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
  // null means "Tümü": no genre filter
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  // How many rows of the filtered list are on screen
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  // Chosen in Ayarlar: true = load on scroll, false = "Daha fazla" button
  const { loadOnScroll } = useSettings();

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

  // Computed on every render from podcasts, query and selectedGenre, so it is never out of sync.
  // Plain toLowerCase(): the Turkish locale would turn "I" into "ı" and break English titles.
  const filtered = podcasts.filter(
    (p) =>
      (selectedGenre === null || p.primaryGenreName === selectedGenre) &&
      p.collectionName.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Set removes duplicate genres; sort() puts them in alphabetical order
  const genres = [...new Set(podcasts.map((p) => p.primaryGenreName))].sort();

  // Adds the next 10, if any filtered podcasts are still hidden
  function loadMore() {
    if (visibleCount < filtered.length) {
      setVisibleCount((c) => c + PAGE_SIZE);
    }
  }

  return (
    // The search box sits outside the FlatList so it keeps focus while typing
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Podcast ara…"
        // Fixed colours: Android would otherwise use dark-mode colours (white) on our white background
        placeholderTextColor="gray"
        value={query}
        // A new search starts again from the first 10 results
        onChangeText={(text) => {
          setQuery(text);
          setVisibleCount(PAGE_SIZE);
        }}
        autoCorrect={false}
        autoCapitalize="none"
      />
      {/* flexGrow/flexShrink: 0 keep the chip row at its natural height (ScrollView defaults both to 1) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipRow}
        contentContainerStyle={styles.chipRowContent}
      >
        <Pressable
          style={[styles.chip, selectedGenre === null && styles.chipSelected]}
          onPress={() => {
            setSelectedGenre(null);
            setVisibleCount(PAGE_SIZE);
          }}
        >
          <Text style={selectedGenre === null && styles.chipTextSelected}>Tümü</Text>
        </Pressable>
        {genres.map((genre) => (
          <Pressable
            key={genre}
            style={[styles.chip, selectedGenre === genre && styles.chipSelected]}
            onPress={() => {
              setSelectedGenre(genre);
              setVisibleCount(PAGE_SIZE);
            }}
          >
            <Text style={selectedGenre === genre && styles.chipTextSelected}>{genre}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <FlatList
        // slice() returns a new array with the first visibleCount items; filtered stays whole
        data={filtered.slice(0, visibleCount)}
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
        // Button mode: show the button only while some filtered podcasts are still hidden
        ListFooterComponent={
          !loadOnScroll && visibleCount < filtered.length ? (
            <View style={styles.footer}>
              <Button title="Daha fazla" onPress={loadMore} />
            </View>
          ) : undefined
        }
        // Scroll mode: scrolling near the bottom adds the next 10.
        // In button mode undefined means FlatList has nothing to call, so scrolling loads nothing.
        onEndReached={loadOnScroll ? loadMore : undefined}
        onEndReachedThreshold={0.2}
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
    color: 'black', // typed text, also fixed so it never turns white in dark mode
  },
  chipRow: {
    flexGrow: 0, // don't stretch to fill the screen
    flexShrink: 0, // don't get squashed by the long FlatList below
    marginBottom: 8,
  },
  chipRowContent: {
    paddingHorizontal: 12, // padding on the scrolling content, so chips still slide to the screen edge
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 16,
  },
  chipSelected: {
    backgroundColor: '#007AFF',
  },
  chipTextSelected: {
    color: 'white',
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
  footer: {
    padding: 12,
  },
});
