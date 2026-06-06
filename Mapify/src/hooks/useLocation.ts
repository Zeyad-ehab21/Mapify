import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { Region } from '../types/map.types';

interface LocationState {
    region: Region | null;
    loading: boolean 
    error: string | null;
}

export default function useLocation() {
    const [state , setState] = useState <LocationState>({
        region: null,
        loading: true,
        error: null,
    })
    
    useEffect(() => {
        async function getLocation() {
            const {status} = await Location.requestForegroundPermissionsAsync();
            if(status !== 'granted'){
                setState({
        region: null,
        error: 'Permission to access location was denied',
        loading: false
    })
    return;
    
}
const location = await Location.getCurrentPositionAsync({});

setState({
    region: {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421
    },
    error: null,
    loading: false
})


}
getLocation();
} , [])
  return state;

}