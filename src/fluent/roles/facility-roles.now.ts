import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Role for facility administrators who can manage facilities and approve bookings
export const facilityAdminRole = Role({
    name: 'x_161908_office_fa.facility_admin',
    description: 'Can manage facilities and approve/reject facility bookings'
})

// Role for regular users who can book facilities
export const facilityUserRole = Role({
    name: 'x_161908_office_fa.facility_user',
    description: 'Can book available facilities and view their bookings'
})