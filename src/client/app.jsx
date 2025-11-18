import React, { useEffect, useState, useMemo } from 'react';
import { FacilityService } from './services/FacilityService.js';
import FacilityBookingForm from './components/FacilityBookingForm.jsx';
import FacilityList from './components/FacilityList.jsx';
import BookingList from './components/BookingList.jsx';
import './app.css';

export default function App() {
  const facilityService = useMemo(() => new FacilityService(), []);
  const [facilities, setFacilities] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('book');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [facilityService]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [facilitiesData, bookingsData] = await Promise.all([
        facilityService.getFacilities(),
        facilityService.getBookings()
      ]);
      setFacilities(facilitiesData);
      setBookings(bookingsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = () => {
    loadData();
  };

  if (loading) {
    return <div className="loading">Loading facility data...</div>;
  }

  return (
    <div className="facility-app">
      <header className="app-header">
        <h1>Office Facility Management</h1>
        <nav className="tab-nav">
          <button 
            className={activeTab === 'book' ? 'active' : ''}
            onClick={() => setActiveTab('book')}
          >
            Book Facility
          </button>
          <button 
            className={activeTab === 'facilities' ? 'active' : ''}
            onClick={() => setActiveTab('facilities')}
          >
            View Facilities
          </button>
          <button 
            className={activeTab === 'bookings' ? 'active' : ''}
            onClick={() => setActiveTab('bookings')}
          >
            My Bookings
          </button>
        </nav>
      </header>

      <main className="app-content">
        {activeTab === 'book' && (
          <FacilityBookingForm 
            facilities={facilities} 
            service={facilityService}
            onBookingCreated={refreshData}
          />
        )}
        
        {activeTab === 'facilities' && (
          <FacilityList facilities={facilities} />
        )}
        
        {activeTab === 'bookings' && (
          <BookingList 
            bookings={bookings} 
            service={facilityService}
            onBookingUpdate={refreshData}
          />
        )}
      </main>
    </div>
  );
}