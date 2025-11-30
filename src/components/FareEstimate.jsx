import React from 'react';
import { Block, BlockTitle } from 'framework7-react';
import { formatCurrency, formatDuration, formatDistance } from '../utils/format';

const FareEstimate = ({ route, fare }) => {
  if (!route || !fare) return null;

  return (
    <Block strong inset>
      <BlockTitle>Ride Estimate</BlockTitle>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{formatCurrency(fare)}</div>
          <div style={{ color: '#888' }}>
            {formatDistance(route.distance / 1000)} • {formatDuration(route.duration / 60)}
          </div>
        </div>
        <div>
          {/* Car icon or type */}
          🚗 Standard
        </div>
      </div>
    </Block>
  );
};

export default FareEstimate;
