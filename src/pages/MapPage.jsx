import React, { useState } from 'react';
import { Page, Navbar, Toolbar, Link, Sheet, Block, Button, BlockTitle } from 'framework7-react';
import MapView from '../components/MapView';
import SearchBar from '../components/SearchBar';
import useStore from '../store/useStore';

const MapPage = () => {
  const { pickupLocation } = useStore();
  const [sheetOpened, setSheetOpened] = useState(false);

  // Open sheet when pickup location is selected
  React.useEffect(() => {
    if (pickupLocation) {
      setSheetOpened(true);
    }
  }, [pickupLocation]);

  return (
    <Page name="map" noNavbar>
      {/* Search Bar Floating */}
      <SearchBar />
      
      {/* Map takes full screen */}
      <MapView />

      {/* Bottom Sheet for Ride Details */}
      <Sheet
        opened={sheetOpened}
        onSheetClosed={() => setSheetOpened(false)}
        style={{ height: 'auto', borderRadius: '16px 16px 0 0' }}
        swipeToClose
        backdrop
      >
        <BlockTitle large>Plan your ride</BlockTitle>
        <Block>
          <p><strong>Pickup:</strong> {pickupLocation?.address}</p>
          <Button fill large href="/request-ride/" onClick={() => setSheetOpened(false)}>
            Confirm Pickup
          </Button>
        </Block>
      </Sheet>

      <Toolbar bottom tabbar labels>
        <Link tabLink="#view-home" tabLinkActive iconIos="f7:map" iconMd="material:map" text="Map" />
        <Link tabLink="#view-activity" iconIos="f7:clock" iconMd="material:history" text="Activity" />
        <Link tabLink="#view-profile" iconIos="f7:person_circle" iconMd="material:person" text="Profile" />
      </Toolbar>
    </Page>
  );
};

export default MapPage;
