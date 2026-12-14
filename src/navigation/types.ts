import type { NavigatorScreenParams } from '@react-navigation/native';

// One podcast record from the iTunes Search API (keyed by collectionId)
export type Podcast = {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl100: string;
  primaryGenreName: string;
  trackCount: number;
  releaseDate: string;
  collectionViewUrl: string;
};

// Screens in the bottom tab navigator (no params)
export type TabParamList = {
  Liste: undefined;
  Kaydedilenler: undefined;
  Ayarlar: undefined;
};

// Screens in the root stack.
// Tabs holds the whole tab navigator; Detay receives its podcast via route.params.
export type RootStackParamList = {
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  Detay: { podcast: Podcast };
};
