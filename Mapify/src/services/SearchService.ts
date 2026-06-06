import { SearchResult } from '../types/map.types';

const BASE_URL = 'https://nominatim.openstreetmap.org/search';

export async function searchPlaces(query: string): Promise<SearchResult[]> {

if (!query.trim()) return []

const url = `${BASE_URL}?q=${encodeURIComponent(query)}&format=json&kimit=5`;
const response = await fetch(url , {
    headers:{
        "Accept-Language": "ar",
        'User-Agent': 'MapApp/1.0' ,

    },
});
if(!response.ok){
    throw new Error(`HTTP error : ${response.status}`);
}
const data: SearchResult[] = await response.json();
  return data;

}
