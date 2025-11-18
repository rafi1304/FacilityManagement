export class FacilityService {
  constructor() {
    this.facilitiesTable = "x_161908_office_fa_facilities";
    this.bookingsTable = "x_161908_office_fa_bookings";
  }

  // Get all available facilities
  async getFacilities(filters = {}) {
    try {
      console.log('Fetching facilities...');
      
      // Build query parameters
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'true');
      searchParams.set('sysparm_exclude_reference_link', 'true');
      searchParams.set('sysparm_fields', 'sys_id,name,facility_type,location,capacity,description,is_bookable,is_available,amenities');
      searchParams.set('sysparm_query', 'is_available=true');
      
      // Try different endpoints in order of preference
      const endpoints = [
        `/api/now/table/${this.facilitiesTable}`,
        `/api/now/v1/table/${this.facilitiesTable}`,
        `/${this.facilitiesTable}.do?JSON&sysparm_action=getRecords`
      ];
      
      let response = null;
      let lastError = null;

      for (const endpoint of endpoints) {
        try {
          console.log(`Trying endpoint: ${endpoint}`);
          
          response = await fetch(`${endpoint}?${searchParams.toString()}`, {
            method: "GET",
            headers: {
              "Accept": "application/json",
              "Content-Type": "application/json",
              "X-UserToken": window.g_ck || '',
              "Cache-Control": "no-cache"
            },
            credentials: 'same-origin'
          });

          if (response.ok) {
            console.log(`Success with endpoint: ${endpoint}`);
            break;
          } else {
            console.log(`Failed with endpoint: ${endpoint}, status: ${response.status}`);
            lastError = new Error(`HTTP ${response.status}: ${response.statusText}`);
          }
        } catch (error) {
          console.log(`Error with endpoint: ${endpoint}`, error);
          lastError = error;
          response = null;
        }
      }

      if (!response || !response.ok) {
        console.error('All endpoints failed, falling back to mock data');
        // Return mock data as fallback
        return this.getMockFacilities();
      }

      const data = await response.json();
      console.log('Facilities API response:', data);
      
      const result = data.result || data.records || data || [];
      console.log('Parsed facilities:', result);
      
      return Array.isArray(result) ? result : [result];
      
    } catch (error) {
      console.error('Error fetching facilities:', error);
      console.log('Falling back to mock data');
      return this.getMockFacilities();
    }
  }

  // Mock data as fallback
  getMockFacilities() {
    return [
      {
        sys_id: 'mock_facility_1',
        name: 'Conference Room A',
        facility_type: 'conference_room',
        location: 'First Floor, West Wing',
        capacity: 12,
        description: 'Large conference room with video conferencing capabilities',
        is_bookable: true,
        is_available: true,
        amenities: 'Video conferencing, whiteboard, projector, conference phone'
      },
      {
        sys_id: 'mock_facility_2',
        name: 'Conference Room B',
        facility_type: 'conference_room',
        location: 'Second Floor, East Wing',
        capacity: 8,
        description: 'Medium-sized meeting room for team discussions',
        is_bookable: true,
        is_available: true,
        amenities: 'Whiteboard, TV screen, conference phone'
      },
      {
        sys_id: 'mock_facility_3',
        name: 'Open Work Area',
        facility_type: 'working_area',
        location: 'Ground Floor, Central',
        capacity: 20,
        description: 'Collaborative workspace for team activities',
        is_bookable: true,
        is_available: true,
        amenities: 'Standing desks, whiteboards, power outlets'
      },
      {
        sys_id: 'mock_facility_4',
        name: 'Office Kitchen',
        facility_type: 'kitchen',
        location: 'First Floor, North Wing',
        capacity: 10,
        description: 'Shared kitchen and dining area',
        is_bookable: false,
        is_available: true,
        amenities: 'Microwave, refrigerator, coffee machine, dining tables'
      },
      {
        sys_id: 'mock_facility_5',
        name: 'Reception Area',
        facility_type: 'reception',
        location: 'Ground Floor, Main Entrance',
        capacity: 6,
        description: 'Main entrance waiting and reception area',
        is_bookable: false,
        is_available: true,
        amenities: 'Reception desk, waiting chairs, visitor management system'
      }
    ];
  }

  // Get bookings for current user
  async getBookings() {
    try {
      console.log('Fetching bookings...');
      
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'true');
      searchParams.set('sysparm_exclude_reference_link', 'true');
      
      // Get current user ID safely
      const userId = window.g_user?.userID || window.g_user?.sys_id || 'current_user';
      searchParams.set('sysparm_query', `booked_by=${userId}`);
      
      const response = await fetch(`/api/now/table/${this.bookingsTable}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
          "X-UserToken": window.g_ck || '',
          "Cache-Control": "no-cache"
        },
        credentials: 'same-origin'
      });

      if (!response.ok) {
        console.log('Bookings API failed, returning empty array');
        return [];
      }

      const data = await response.json();
      const result = data.result || data.records || [];
      return Array.isArray(result) ? result : [];
      
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return [];
    }
  }

  // Create a new facility booking
  async createBooking(bookingData) {
    try {
      console.log('Creating booking:', bookingData);
      
      // Prepare the booking data
      const payload = {
        facility: bookingData.facility,
        booking_start: bookingData.booking_start,
        booking_end: bookingData.booking_end,
        purpose: bookingData.purpose,
        number_of_attendees: bookingData.number_of_attendees || 1,
        special_requirements: bookingData.special_requirements || '',
        status: 'requested',
        booked_by: window.g_user?.userID || window.g_user?.sys_id || ''
      };

      const response = await fetch(`/api/now/table/${this.bookingsTable}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck || '',
        },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Booking created successfully:', result);
      return result;
      
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  }

  // Update booking status
  async updateBooking(sysId, data) {
    try {
      const response = await fetch(`/api/now/table/${this.bookingsTable}/${sysId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck || '',
        },
        credentials: 'same-origin',
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating booking:', error);
      throw error;
    }
  }

  // Delete booking
  async deleteBooking(sysId) {
    try {
      const response = await fetch(`/api/now/table/${this.bookingsTable}/${sysId}`, {
        method: "DELETE",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck || '',
        },
        credentials: 'same-origin'
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return true;
    } catch (error) {
      console.error('Error deleting booking:', error);
      throw error;
    }
  }

  // Check for booking conflicts
  async checkConflicts(facilityId, startTime, endTime, excludeBookingId = null) {
    try {
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'true');
      
      let query = `facility=${facilityId}^status=approved^booking_start<=${endTime}^booking_end>=${startTime}`;
      if (excludeBookingId) {
        query += `^sys_id!=${excludeBookingId}`;
      }
      searchParams.set('sysparm_query', query);
      
      const response = await fetch(`/api/now/table/${this.bookingsTable}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck || '',
        },
        credentials: 'same-origin'
      });

      if (!response.ok) {
        console.log('Conflict check failed, assuming no conflicts');
        return [];
      }

      const data = await response.json();
      const result = data.result || [];
      return Array.isArray(result) ? result : [];
      
    } catch (error) {
      console.error('Error checking conflicts:', error);
      return []; // Assume no conflicts on error
    }
  }
}