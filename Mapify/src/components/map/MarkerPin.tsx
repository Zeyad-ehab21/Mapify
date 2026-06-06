import React from 'react';
import { Marker } from 'react-native-maps';
import { MapMarker } from '../../types/map.types';

interface Props {
    marker: MapMarker;
    onPress: (id: string) => void;
}

export default function MarkerPin({marker , onPress} : Props) {
    return(
        <Marker 
        coordinate={marker.coordinate}
        title={marker.title}
        description={marker.description}
        onPress={() => onPress(marker.id)}
        />
    )
}