import React, { useEffect, useState } from 'react';
import { Page, Navbar, Block, BlockTitle, Preloader, Sheet, Button, List, ListItem, Icon } from 'framework7-react';
import useStore from '../store/useStore';
import MapView from '../components/MapView';
import websocket from '../services/websocket';

const RideStatusPage = () => {
  const { rideStatus, setRideStatus } = useStore();
  const [driver, setDriver] = useState(null);

  useEffect(() => {
    websocket.connect();
    
    // Simulate finding a driver after 2 seconds
    if (rideStatus === 'requesting') {
      setTimeout(() => {
        setRideStatus('confirmed');
        setDriver({
          name: 'John Doe',
          car: 'Toyota Camry',
          plate: 'ABC-123',
          rating: 4.9,
          image: 'https://cdn.framework7.io/placeholder/people-160x160-1.jpg'
        });
      }, 2000);
    }

    return () => {
      websocket.disconnect();
    };
  }, [rideStatus]);

  return (
    <Page name="ride-status" noNavbar>
      {/* Map Background */}
      <div style={{ height: '100%', width: '100%', position: 'absolute', top: 0, left: 0 }}>
        <MapView />
      </div>

      {/* Status Overlay */}
      <Sheet
        opened={true}
        backdrop={false}
        style={{ height: 'auto', borderRadius: '16px 16px 0 0', paddingBottom: '20px' }}
      >
        <BlockTitle large style={{ marginTop: '16px' }}>
          {rideStatus === 'requesting' ? 'Finding your ride...' : 'Driver is on the way'}
        </BlockTitle>
        
        {rideStatus === 'requesting' ? (
          <Block className="text-align-center">
            <Preloader size={48} />
            <p>Scanning nearby drivers...</p>
            <Button color="red" fill onClick={() => setRideStatus('idle')}>Cancel Request</Button>
          </Block>
        ) : (
          <Block>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
              <img 
                src={driver?.image} 
                style={{ width: 60, height: 60, borderRadius: '50%', marginRight: 16 }} 
              />
              <div>
                <div style={{ fontSize: '18px', fontWeight: 'bold' }}>{driver?.name}</div>
                <div style={{ color: '#888' }}>{driver?.car} • {driver?.plate}</div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Icon f7="star_fill" size={14} color="orange" />
                  <span style={{ marginLeft: 4 }}>{driver?.rating}</span>
                </div>
              </div>
              <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>4 min</div>
                <div style={{ color: '#888' }}>ETA</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <Button fill color="green" iconF7="phone_fill">Call</Button>
              <Button fill color="blue" iconF7="chat_bubble_fill">Message</Button>
            </div>
            <Button color="red" style={{ marginTop: '16px' }}>Cancel Ride</Button>
          </Block>
        )}
      </Sheet>
    </Page>
  );
};

export default RideStatusPage;
