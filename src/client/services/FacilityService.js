export class FacilityService {
  constructor() {
    this.facilitiesTable = "x_161908_office_fa_facilities";
    this.bookingsTable = "x_161908_office_fa_bookings";
  }

  // Get all available facilities
  async getFacilities(filters = {}) {
    try {
      const searchParams = new URLSearchParams(filters);
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_query', 'is_available=true');
      
      const response = await fetch(`/api/now/table/${this.facilitiesTable}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch facilities');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching facilities:', error);
      throw error;
    }
  }

  // Get bookings for current user
  async getBookings() {
    try {
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'all');
      searchParams.set('sysparm_query', 'booked_by=' + window.g_user.userID);
      
      const response = await fetch(`/api/now/table/${this.bookingsTable}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to fetch bookings');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error fetching bookings:', error);
      throw error;
    }
  }

  // Create a new facility booking
  async createBooking(bookingData) {
    try {
      const response = await fetch(`/api/now/table/${this.bookingsTable}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to create booking');
      }

      return await response.json();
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
          "X-UserToken": window.g_ck
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to update booking');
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
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to delete booking');
      }

      return response.ok;
    } catch (error) {
      console.error('Error deleting booking:', error);
      throw error;
    }
  }

  // Check for booking conflicts
  async checkConflicts(facilityId, startTime, endTime, excludeBookingId = null) {
    try {
      const searchParams = new URLSearchParams();
      searchParams.set('sysparm_display_value', 'all');
      
      let query = `facility=${facilityId}^status=approved^booking_start<=${endTime}^booking_end>=${startTime}`;
      if (excludeBookingId) {
        query += `^sys_id!=${excludeBookingId}`;
      }
      searchParams.set('sysparm_query', query);
      
      const response = await fetch(`/api/now/table/${this.bookingsTable}?${searchParams.toString()}`, {
        method: "GET",
        headers: {
          "Accept": "application/json",
          "X-UserToken": window.g_ck
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Failed to check conflicts');
      }

      const { result } = await response.json();
      return result || [];
    } catch (error) {
      console.error('Error checking conflicts:', error);
      throw error;
    }
  }
}