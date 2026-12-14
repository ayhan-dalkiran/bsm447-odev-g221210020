import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useSaved } from '../context/SavedContext';
import type { RootStackParamList, TabParamList } from '../navigation/types';

// Kaydedilenler is a tab, but it also needs to open Detay in the parent stack,
// so its props combine the tab props and the stack props (same as ListScreen).
type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Kaydedilenler'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SavedScreen({ navigation }: Props) {
  const { saved } = useSaved();

  if (saved.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Henüz kayıt yok</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={saved}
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
