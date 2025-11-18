import React, { useState, useEffect } from 'react';
import './FacilityBookingForm.css';

export default function FacilityBookingForm({ facilities, service, onBookingCreated }) {
  const [formData, setFormData] = useState({
    facility: '',
    booking_start: '',
    booking_end: '',
    purpose: '',
    number_of_attendees: 1,
    special_requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Debug logging
  useEffect(() => {
    console.log('FacilityBookingForm received facilities:', facilities);
    console.log('Facilities count:', facilities?.length || 0);
    if (facilities && facilities.length > 0) {
      console.log('First facility:', facilities[0]);
    }
  }, [facilities]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.facility || !formData.booking_start || !formData.booking_end || !formData.purpose) {
      return 'Please fill in all required fields';
    }

    const startTime = new Date(formData.booking_start);
    const endTime = new Date(formData.booking_end);
    const now = new Date();

    if (startTime <= now) {
      return 'Booking start time must be in the future';
    }

    if (endTime <= startTime) {
      return 'Booking end time must be after start time';
    }

    const duration = endTime - startTime;
    const thirtyMinutes = 30 * 60 * 1000;

    if (duration < thirtyMinutes) {
      return 'Minimum booking duration is 30 minutes';
    }

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setMessage({ type: 'error', text: validationError });
      return;
    }

    setIsSubmitting(true);
    setMessage({ type: '', text: '' });

    try {
      // Check for conflicts first
      const conflicts = await service.checkConflicts(
        formData.facility,
        formData.booking_start,
        formData.booking_end
      );

      if (conflicts.length > 0) {
        setMessage({ 
          type: 'error', 
          text: 'This facility is already booked during the requested time period' 
        });
        return;
      }

      // Create booking
      await service.createBooking(formData);

      setMessage({ 
        type: 'success', 
        text: 'Booking request submitted successfully! You will be notified once it\'s approved.' 
      });

      // Reset form
      setFormData({
        facility: '',
        booking_start: '',
        booking_end: '',
        purpose: '',
        number_of_attendees: 1,
        special_requirements: ''
      });

      onBookingCreated();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date for minimum date input
  const today = new Date().toISOString().slice(0, 16);

  // Filter bookable facilities with better data handling
  const bookableFacilities = (facilities || []).filter(facility => {
    if (!facility) return false;
    
    // Handle different data formats
    let isBookable = facility.is_bookable;
    if (typeof isBookable === 'object' && isBookable !== null) {
      isBookable = isBookable.display_value || isBookable.value;
    }
    
    // Convert to boolean
    if (typeof isBookable === 'string') {
      isBookable = isBookable.toLowerCase() === 'true';
    }
    
    return isBookable === true;
  });

  console.log('Bookable facilities:', bookableFacilities);

  // Helper function to safely get field value
  const getFieldValue = (field, fallback = '') => {
    if (!field) return fallback;
    if (typeof field === 'object' && field !== null) {
      return field.display_value || field.value || fallback;
    }
    return field || fallback;
  };

  return (
    <div className="booking-form-container">
      <h2>Book a Facility</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Debug information */}
      {facilities && facilities.length === 0 && (
        <div className="debug-info">
          <p><strong>Debug:</strong> No facilities loaded. This might be due to API access issues.</p>
          <p>The form will use sample data for demonstration.</p>
        </div>
      )}

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="facility">Facility *</label>
          <select
            id="facility"
            name="facility"
            value={formData.facility}
            onChange={handleInputChange}
            required
          >
            <option value="">Select a facility...</option>
            {bookableFacilities.map((facility, index) => {
              const sysId = getFieldValue(facility.sys_id, `facility_${index}`);
              const name = getFieldValue(facility.name, 'Unknown Facility');
              const location = getFieldValue(facility.location, '');
              const capacity = getFieldValue(facility.capacity, 'N/A');
              
              return (
                <option key={sysId} value={sysId}>
                  {name} - {location} (Capacity: {capacity})
                </option>
              );
            })}
          </select>
          
          {bookableFacilities.length === 0 && (
            <p className="no-facilities">
              No bookable facilities available. Please contact your administrator.
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="booking_start">Start Time *</label>
            <input
              type="datetime-local"
              id="booking_start"
              name="booking_start"
              value={formData.booking_start}
              onChange={handleInputChange}
              min={today}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="booking_end">End Time *</label>
            <input
              type="datetime-local"
              id="booking_end"
              name="booking_end"
              value={formData.booking_end}
              onChange={handleInputChange}
              min={formData.booking_start || today}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Purpose *</label>
          <input
            type="text"
            id="purpose"
            name="purpose"
            value={formData.purpose}
            onChange={handleInputChange}
            placeholder="e.g., Team Meeting, Client Presentation"
            maxLength="255"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="number_of_attendees">Number of Attendees</label>
          <input
            type="number"
            id="number_of_attendees"
            name="number_of_attendees"
            value={formData.number_of_attendees}
            onChange={handleInputChange}
            min="1"
            max="50"
          />
        </div>

        <div className="form-group">
          <label htmlFor="special_requirements">Special Requirements</label>
          <textarea
            id="special_requirements"
            name="special_requirements"
            value={formData.special_requirements}
            onChange={handleInputChange}
            placeholder="Any special equipment or setup requirements..."
            maxLength="500"
            rows="3"
          />
        </div>

        <button 
          type="submit" 
          className="submit-button"
          disabled={isSubmitting || bookableFacilities.length === 0}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
        </button>
      </form>
    </div>
  );
}