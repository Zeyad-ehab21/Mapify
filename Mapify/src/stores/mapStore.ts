import { create } from 'zustand';
import { MapMarker, Region } from '../types/map.types';

interface MapStore {
  // الـ State
  markers: MapMarker[];
  region: Region;

  // الـ Actions
  addMarker: (marker: MapMarker) => void;
  deleteMarker: (id: string) => void;
  setRegion: (region: Region) => void;
}

const INITIAL_REGION: Region = {
  latitude: 30.0444,
  longitude: 31.2357,
  latitudeDelta: 5,
  longitudeDelta: 5,
};

export const useMapStore = create<MapStore>((set) => ({
  // القيم الابتدائية
  markers: [
    {
      id: '1',
      coordinate: { latitude: 30.0444, longitude: 31.2357 },
      title: 'القاهرة',
      description: 'عاصمة مصر',
    },
    {
      id: '2',
      coordinate: { latitude: 31.2001, longitude: 29.9187 },
      title: 'الإسكندرية',
      description: 'عروس البحر المتوسط',
    },
  ],
  region: INITIAL_REGION,

  // الـ Actions
  addMarker: (marker) =>
    set((state) => ({ markers: [...state.markers, marker] })),

  deleteMarker: (id) =>
    set((state) => ({ markers: state.markers.filter((m) => m.id !== id) })),

  setRegion: (region) => set({ region }),
}));