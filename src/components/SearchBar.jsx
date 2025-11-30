import React, { useState, useEffect } from 'react';
import { Searchbar, List, ListItem, Card } from 'framework7-react';
import api from '../services/api';
import useStore from '../store/useStore';

const SearchBarComponent = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const { setMapCenter, setPickupLocation } = useStore();

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.length > 2) {
        try {
          const response = await api.get(`/search?q=${encodeURIComponent(query)}`);
          setResults(response.data.features || []);
        } catch (error) {
          console.error('Search error:', error);
        }
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const handleSelect = (feature) => {
    const [lon, lat] = feature.geometry.coordinates;
    setMapCenter([lat, lon]); // Leaflet uses [lat, lon]
    setPickupLocation({
      lat,
      lon,
      address: feature.properties.label || feature.place_name,
    });
    setResults([]);
    setQuery('');
  };

  return (
    <div className="search-container" style={{ 
      position: 'absolute', 
      top: 20, 
      left: 16, 
      right: 16, 
      zIndex: 1000 
    }}>
      <Card className="no-margin" style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <Searchbar
          clearButton={true}
          placeholder="Where to?"
          value={query}
          onInput={(e) => setQuery(e.target.value)}
          style={{ boxShadow: 'none' }}
        />
      </Card>
      {results.length > 0 && (
        <Card className="no-margin" style={{ marginTop: 8, borderRadius: '8px', overflow: 'hidden' }}>
          <List style={{ margin: 0 }}>
            {results.map((feature) => (
              <ListItem
                key={feature.id}
                title={feature.properties.label || feature.place_name}
                onClick={() => handleSelect(feature)}
                link="#"
              />
            ))}
          </List>
        </Card>
      )}
    </div>
  );
};

export default SearchBarComponent;
