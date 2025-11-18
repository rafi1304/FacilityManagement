import React from 'react';

export default function FacilityList({ facilities }) {
  if (!facilities.length) {
    return <div className="no-data">No facilities available</div>;
  }

  return (
    <div className="facility-list">
      <h2>Available Facilities</h2>
      <div className="facilities-grid">
        {facilities.map(facility => {
          const sysId = typeof facility.sys_id === 'object' ? facility.sys_id.value : facility.sys_id;
          const name = typeof facility.name === 'object' ? facility.name.display_value : facility.name;
          const facilityType = typeof facility.facility_type === 'object' ? facility.facility_type.display_value : facility.facility_type;
          const location = typeof facility.location === 'object' ? facility.location.display_value : facility.location;
          const capacity = typeof facility.capacity === 'object' ? facility.capacity.display_value : facility.capacity;
          const description = typeof facility.description === 'object' ? facility.description.display_value : facility.description;
          const amenities = typeof facility.amenities === 'object' ? facility.amenities.display_value : facility.amenities;
          const isBookable = typeof facility.is_bookable === 'object' ? facility.is_bookable.display_value === 'true' : String(facility.is_bookable) === 'true';
          
          return (
            <div key={sysId} className="facility-card">
              <div className="facility-header">
                <h3>{name}</h3>
                <span className={`facility-type ${facilityType?.replace(' ', '-').toLowerCase()}`}>
                  {facilityType}
                </span>
              </div>
              
              <div className="facility-details">
                <p><strong>Location:</strong> {location}</p>
                {capacity && <p><strong>Capacity:</strong> {capacity} people</p>}
                {description && <p><strong>Description:</strong> {description}</p>}
                {amenities && <p><strong>Amenities:</strong> {amenities}</p>}
              </div>
              
              <div className="facility-status">
                <span className={`status-badge ${isBookable ? 'bookable' : 'not-bookable'}`}>
                  {isBookable ? 'Available for Booking' : 'Not Bookable'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}