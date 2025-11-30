import React from 'react';
import { App, View } from 'framework7-react';
import routes from './routes';
import useStore from './store/useStore';

const MyApp = () => {
  // Framework7 Parameters
  const f7params = {
    name: 'Ride Sharing App',
    theme: 'auto', // Automatic theme detection
    routes
    
  };

  return (
    <App { ...f7params }>
      <View main url="/" />
    </App>
  );
};

export default MyApp;
