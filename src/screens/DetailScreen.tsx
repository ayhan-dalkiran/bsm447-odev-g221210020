import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Detay'>;

export default function DetailScreen({ route }: Props) {
  // The record comes only from route.params
  const { podcast } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{podcast.collectionName}</Text>
      <Text>{podcast.artistName}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
