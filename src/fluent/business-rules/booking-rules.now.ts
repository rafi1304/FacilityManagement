import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { validateBookingTiming, sendBookingNotification } from '../../server/booking-validation.js'

// Business rule to validate booking timing and conflicts
export const validateBookingRule = BusinessRule({
    $id: Now.ID['booking_validation'],
    name: 'Validate Facility Booking',
    table: 'x_161908_office_fa_bookings',
    when: 'before',
    action: ['insert', 'update'],
    script: validateBookingTiming,
    order: 100,
    active: true,
    description: 'Validates booking timing and checks for conflicts',
})

// Business rule to send notifications on booking status changes
export const bookingNotificationRule = BusinessRule({
    $id: Now.ID['booking_notification'],
    name: 'Booking Status Notification',
    table: 'x_161908_office_fa_bookings',
    when: 'after',
    action: ['update'],
    script: sendBookingNotification,
    condition: 'current.status.changes()',
    order: 250,
    active: true,
    description: 'Sends notifications when booking status changes',
})
