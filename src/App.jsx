import React, { useState, useCallback } from 'react';
import BookEventButton from './BookEventButton.jsx'; 
import './styles.css';

function App() {
  const [bookings, setBookings] = useState(0);
  const [eventName, setEventName] = useState('React Workshop');

  const handleBookEvent = useCallback(() => {
    console.log('Booking event for:', eventName);
    setBookings(prev => prev + 1);
  }, [eventName]);

  return (
    <div className="app">
      <h1>Event Booking Portal</h1>

      <label className="label">
        Select Event:
        <select
          value={eventName}
          onChange={e => setEventName(e.target.value)}
          className="select"
        >
          <option>React Workshop</option>
          <option>Node.js Bootcamp</option>
          <option>UI/UX Meetup</option>
        </select>
      </label>

      <p className="info">
        Current Event: <strong>{eventName}</strong>
      </p>
      <p className="info">
        Total Bookings: <strong>{bookings}</strong>
      </p>

      <BookEventButton onBook={handleBookEvent} />

      <p className="hint">Open the console to see logs and verify re-renders.</p>
    </div>
  );
}

export default App;
