import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, StyleSheet, Text, View } from 'react-native';

import type { Podcast, RootStackParamList, TabParamList } from '../navigation/types';

// Liste is a tab, but it also needs to open Detay in the parent stack,
// so its props combine the tab props and the stack props.
type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Liste'>,
  NativeStackScreenProps<RootStackParamList>
>;

// Temporary sample data, used only to test passing params to Detay
const samplePodcast: Podcast = {
  collectionId: 1,
  collectionName: "Örnek Bilim Podcast'i",
  artistName: 'Örnek Yapımcı',
  artworkUrl100: '',
  primaryGenreName: 'Science',
  trackCount: 10,
  releaseDate: '2026-01-01T00:00:00Z',
  collectionViewUrl: '',
};

export default function ListScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text>Podcast listesi burada olacak.</Text>
      <Button
        title="Örnek detayı aç"
        onPress={() => navigation.navigate('Detay', { podcast: samplePodcast })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
});
