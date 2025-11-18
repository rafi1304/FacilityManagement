import React, { useState } from 'react';

export default function BookingList({ bookings, service, onBookingUpdate }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleCancelBooking = async (booking) => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    setIsUpdating(true);
    setMessage({ type: '', text: '' });

    try {
      const sysId = typeof booking.sys_id === 'object' ? booking.sys_id.value : booking.sys_id;
      await service.updateBooking(sysId, { status: 'cancelled' });
      setMessage({ type: 'success', text: 'Booking cancelled successfully' });
      onBookingUpdate();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setIsUpdating(false);
    }
  };

  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return 'N/A';
    const dateTime = typeof dateTimeStr === 'object' ? dateTimeStr.display_value : dateTimeStr;
    return new Date(dateTime).toLocaleString();
  };

  const getStatusClass = (status) => {
    const statusValue = typeof status === 'object' ? status.display_value : status;
    return `status-${statusValue?.toLowerCase().replace(' ', '-')}`;
  };

  const canCancelBooking = (booking) => {
    const status = typeof booking.status === 'object' ? booking.status.display_value : booking.status;
    const startTime = typeof booking.booking_start === 'object' ? booking.booking_start.display_value : booking.booking_start;
    
    return ['requested', 'approved'].includes(status) && new Date(startTime) > new Date();
  };

  if (!bookings.length) {
    return (
      <div className="booking-list">
        <h2>My Bookings</h2>
        <div className="no-data">You have no facility bookings</div>
      </div>
    );
  }

  return (
    <div className="booking-list">
      <h2>My Bookings</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="bookings-container">
        {bookings.map(booking => {
          const sysId = typeof booking.sys_id === 'object' ? booking.sys_id.value : booking.sys_id;
          const facilityName = typeof booking.facility === 'object' ? booking.facility.display_value : booking.facility;
          const purpose = typeof booking.purpose === 'object' ? booking.purpose.display_value : booking.purpose;
          const status = typeof booking.status === 'object' ? booking.status.display_value : booking.status;
          const attendees = typeof booking.number_of_attendees === 'object' ? booking.number_of_attendees.display_value : booking.number_of_attendees;
          
          return (
            <div key={sysId} className="booking-card">
              <div className="booking-header">
                <h3>{facilityName}</h3>
                <span className={`status-badge ${getStatusClass(booking.status)}`}>
                  {status}
                </span>
              </div>
              
              <div className="booking-details">
                <p><strong>Purpose:</strong> {purpose}</p>
                <p><strong>Start:</strong> {formatDateTime(booking.booking_start)}</p>
                <p><strong>End:</strong> {formatDateTime(booking.booking_end)}</p>
                {attendees && <p><strong>Attendees:</strong> {attendees}</p>}
              </div>
              
              {canCancelBooking(booking) && (
                <div className="booking-actions">
                  <button 
                    onClick={() => handleCancelBooking(booking)}
                    className="cancel-button"
                    disabled={isUpdating}
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}