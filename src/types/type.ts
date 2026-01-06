// src/types/types.ts

// Navigation Types
export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
};

export type MainTabsParamList = {
  Search: undefined;
  Events: undefined;
  Favourites: undefined;
  Profile: undefined;
};

// Component Props Types
export interface EventCardProps {
  event: Event;
  onToggleFavorite: (event: Event) => void;
  isFavorite?: boolean;
}

export interface FavoriteCardProps {
  event: Event;
  onRemove: () => void;
}

// Re-export from apiSlice for convenience
export type { User, Event, LoginCredentials, AuthResult } from '../redux/api/apiSlice';