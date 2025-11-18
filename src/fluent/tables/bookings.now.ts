import '@servicenow/sdk/global'
import { Table, StringColumn, DateTimeColumn, ReferenceColumn, IntegerColumn } from '@servicenow/sdk/core'

// Facility bookings table for managing reservations
export const x_161908_office_fa_bookings = Table({
    name: 'x_161908_office_fa_bookings',
    label: 'Facility Bookings',
    schema: {
        facility: ReferenceColumn({
            label: 'Facility',
            referenceTable: 'x_161908_office_fa_facilities',
            mandatory: true
        }),
        booked_by: ReferenceColumn({
            label: 'Booked By',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        booking_start: DateTimeColumn({
            label: 'Booking Start',
            mandatory: true
        }),
        booking_end: DateTimeColumn({
            label: 'Booking End',
            mandatory: true
        }),
        purpose: StringColumn({
            label: 'Purpose',
            maxLength: 255,
            mandatory: true
        }),
        number_of_attendees: IntegerColumn({
            label: 'Number of Attendees',
            min: 1,
            max: 50
        }),
        status: StringColumn({
            label: 'Status',
            choices: {
                requested: { label: 'Requested', sequence: 0 },
                approved: { label: 'Approved', sequence: 1 },
                rejected: { label: 'Rejected', sequence: 2 },
                completed: { label: 'Completed', sequence: 3 },
                cancelled: { label: 'Cancelled', sequence: 4 }
            },
            dropdown: 'dropdown_with_none',
            default: 'requested'
        }),
        special_requirements: StringColumn({
            label: 'Special Requirements',
            maxLength: 500
        }),
        approved_by: ReferenceColumn({
            label: 'Approved By',
            referenceTable: 'sys_user'
        }),
        notes: StringColumn({
            label: 'Notes',
            maxLength: 1000
        })
    },
    display: 'facility',
    extensible: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true
})