import React, { useState } from 'react';
import { Page, Navbar, Block, Button, List, ListItem, Radio, Icon, BlockTitle } from 'framework7-react';
import useStore from '../store/useStore';
import FareEstimate from '../components/FareEstimate';
import MapView from '../components/MapView';

const RideRequestPage = ({ f7router }) => {
  const { route, pickupLocation, destinationLocation, setRideStatus } = useStore();
  const [selectedType, setSelectedType] = useState('standard');

  const rideTypes = [
    { id: 'standard', name: 'Standard', price: 15.50, time: '3 min', icon: 'car_fill' },
    { id: 'premium', name: 'Premium', price: 22.00, time: '5 min', icon: 'car_fill' }, // Use better icons if available
    { id: 'xl', name: 'XL', price: 28.50, time: '8 min', icon: 'bus' },
  ];

  const handleRequestRide = async () => {
    try {
      setRideStatus('requesting');
      f7router.navigate('/ride-status/');
    } catch (error) {
      console.error('Error requesting ride:', error);
    }
  };

  return (
    <Page name="ride-request">
      <Navbar title="Confirm Ride" backLink="Back" />
      
      {/* Mini Map Preview */}
      <div style={{ height: '30vh', width: '100%' }}>
        <MapView />
      </div>

      <BlockTitle>Select Ride</BlockTitle>
      <List mediaList>
        {rideTypes.map((type) => (
          <ListItem
            key={type.id}
            radio
            checked={selectedType === type.id}
            name="ride-type"
            onChange={() => setSelectedType(type.id)}
            title={type.name}
            after={`$${type.price.toFixed(2)}`}
            subtitle={`${type.time} away`}
          >
            <Icon slot="media" f7={type.icon} />
          </ListItem>
        ))}
      </List>

      <BlockTitle>Payment</BlockTitle>
      <List>
        <ListItem title="Visa **** 4242" link="#">
          <Icon slot="media" f7="creditcard" />
        </ListItem>
      </List>

      <Block>
        <Button fill large onClick={handleRequestRide} raised>
          Confirm {rideTypes.find(t => t.id === selectedType)?.name}
        </Button>
      </Block>
    </Page>
  );
};

export default RideRequestPage;
