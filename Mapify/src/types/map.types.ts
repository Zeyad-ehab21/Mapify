export interface Cooridnate{
    latitude: number;
    longitude: number;
}

export interface Region extends Cooridnate{
    latitudeDelta: number;
    longitudeDelta: number;
}


export interface MapMarker{
    id:  string;
    cordinate: Cooridnate;
    title: string;
    description: string;
}

export interface SearchResult {
    place_id: string;
    display_name: string;
    lat: string;
    lon: string;
}