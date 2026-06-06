import React, { useState, useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { debounce } from 'lodash';

interface Props {
  onSearch: (query: string) => void;
  onClear: () => void;
}

export default function SearchBar({ onSearch, onClear }: Props) {
  const [query, setQuery] = useState('');

  // مش هتبعت request إلا بعد 500ms من آخر حرف
  const debouncedSearch = useCallback(
    debounce((text: string) => {
      if (text.trim()) onSearch(text);
    }, 500),
    []
  );

  function handleChangeText(text: string) {
    setQuery(text);
    debouncedSearch(text);
  }

  function handleClear() {
    setQuery('');
    onClear();
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={handleChangeText}
        placeholder="ابحث عن مكان..."
        placeholderTextColor="#999"
      />
      <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
        <Text style={styles.clearText}>مسح</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 10,
    right: 10,
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 8,
    elevation: 5,
    zIndex: 1,
  },
  input: {
    flex: 1,
    fontSize: 16,
    textAlign: 'right',
  },
  clearButton: {
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  clearText: { color: '#999' },
});