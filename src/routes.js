import MapPage from './pages/MapPage';
import RideRequestPage from './pages/RideRequestPage';
import RideStatusPage from './pages/RideStatusPage';

const routes = [
  {
    path: '/',
    component: MapPage,
  },
  {
    path: '/request-ride/',
    component: RideRequestPage,
  },
  {
    path: '/ride-status/',
    component: RideStatusPage,
  },
];

export default routes;
