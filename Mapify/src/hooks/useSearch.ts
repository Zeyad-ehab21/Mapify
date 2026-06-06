import { useState } from 'react';
import { SearchResult } from '../types/map.types';
import { searchPlaces } from '../services/SearchService';
import { getCachedResults, saveResults, initDB } from '../services/CacheRepository';


interface SearchState {
    results: SearchResult[];
    loading: boolean;
    error: string | null;
}
initDB();



export default function useSearch(){
    const [state , setState] = useState<SearchState>({
        results: [],
        loading: false,
        error: null,
    })

    async function search(query: string) {
        setState({ results: [], loading: true, error: null });
        try {
const cached = getCachedResults(query);
if(cached){
setState({ results: cached, loading: false, error: null });
}

            const results = await searchPlaces(query);
            saveResults(query, results);
            setState({ results, loading: false, error: null });
        } catch (error) {
            setState({ results: [], loading: false, error: 'Failed to search places.' });
        }
    }
    function clearResults() {
        setState({ results: [], loading: false, error: null });
    }

    return { ...state, search, clearResults };          
}