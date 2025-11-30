import { io } from 'socket.io-client';

class WebSocketService {
  socket = null;

  connect() {
    if (this.socket) return;

    this.socket = io(import.meta.env.VITE_SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  subscribeToDrivers(callback) {
    if (!this.socket) return;
    this.socket.on('drivers:update', callback);
  }

  unsubscribeFromDrivers(callback) {
    if (!this.socket) return;
    this.socket.off('drivers:update', callback);
  }

  // Example: Subscribe to ride updates
  subscribeToRide(rideId, callback) {
    if (!this.socket) return;
    this.socket.on(`ride:${rideId}`, callback);
  }
}

export default new WebSocketService();
