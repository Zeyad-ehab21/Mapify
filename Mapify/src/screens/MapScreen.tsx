import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, FlatList, TouchableOpacity } from 'react-native';
import MapView from 'react-native-maps';
import { MapMarker, SearchResult } from '../types/map.types';
import MarkerPin from '../components/map/MarkerPin';
import SearchBar from '../components/map/SearchBar';
import useLocation from '../hooks/useLocation';
import useSearch from '../hooks/useSearch';
import { useMapStore } from '../stores/mapStore';

const INITIAL_MARKERS: MapMarker[] = [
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
];

export default function MapScreen() {
  const { loading, error } = useLocation();
  const { results, search, clearResults } = useSearch();


  const markers = useMapStore((state) => state.markers);
  const setMarkers = useMapStore((state) => state.addMarker);
  const setMapRegion = useMapStore((state) => state.setRegion);
  const region = useMapStore((state) => state.region);
  const addMarker = useMapStore((state) => state.addMarker);
  const deleteMarker = useMapStore((state) => state.deleteMarker);


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !region) {
    return (
      <View style={styles.center}>
        <Text>{error || 'مقدرناش نجيب الـ location'}</Text>
      </View>
    );
  }

  function handleSelectResult(result: SearchResult) {
    // نحول الـ lat/lon من string لـ number
    const coordinate = {
      latitude: parseFloat(result.lat),
      longitude: parseFloat(result.lon),
    };

    // نضيف marker جديد
    const newMarker: MapMarker = {
      id: result.place_id,
      coordinate,
      title: result.display_name,
    };
   addMarker(newMarker);

    // نروح للمكان ده على الخريطة
    setMapRegion({
      ...coordinate,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    });

    // نمسح النتايج
    clearResults();
  }

  function handleDeleteMarker(id: string) {
    deleteMarker(id);
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        onRegionChangeComplete={setMapRegion}
        onPress={(e) => {
          const { coordinate } = e.nativeEvent;
          const newMarker: MapMarker = {
            id: Date.now().toString(),
            coordinate,
            title: 'مكان جديد',
            description: 'ضغطت هنا',
          };

          addMarker(newMarker);
        }}
      >
        {markers.map((marker) => (
          <MarkerPin
            key={marker.id}
            marker={marker}
            onPress={handleDeleteMarker}
          />
        ))}
      </MapView>

      <SearchBar onSearch={search} onClear={clearResults} />

      {/* نتايج البحث */}
      {results.length > 0 && (
        <FlatList
          style={styles.resultsList}
          data={results}
          keyExtractor={(item) => item.place_id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultItem}
              onPress={() => handleSelectResult(item)}
            >
              <Text numberOfLines={2}>{item.display_name}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {loading && (
        <View style={styles.searchLoading}>
          <ActivityIndicator size="small" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  resultsList: {
    position: 'absolute',
    top: 110,
    left: 10,
    right: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    maxHeight: 200,
    elevation: 5,
    zIndex: 1,
  },
  resultItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchLoading: {
    position: 'absolute',
    top: 110,
    alignSelf: 'center',
  },
});