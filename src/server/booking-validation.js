import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'

export function validateBookingTiming(current, previous) {
    const startTime = new GlideDateTime(current.getValue('booking_start'))
    const endTime = new GlideDateTime(current.getValue('booking_end'))
    
    // Check if end time is after start time
    if (endTime.compareTo(startTime) <= 0) {
        gs.addErrorMessage('Booking end time must be after start time')
        current.setAbortAction(true)
        return
    }
    
    // Check if booking is at least 30 minutes
    const duration = GlideDateTime.subtract(startTime, endTime)
    const thirtyMinutes = 30 * 60 * 1000 // 30 minutes in milliseconds
    
    if (Math.abs(duration.getNumericValue()) < thirtyMinutes) {
        gs.addErrorMessage('Minimum booking duration is 30 minutes')
        current.setAbortAction(true)
        return
    }
    
    // Check for conflicting bookings
    const conflictingBooking = new GlideRecord('x_161908_office_fa_bookings')
    conflictingBooking.addQuery('facility', current.getValue('facility'))
    conflictingBooking.addQuery('status', 'approved')
    conflictingBooking.addQuery('sys_id', '!=', current.getValue('sys_id'))
    
    // Check if new booking overlaps with existing bookings
    const filter = conflictingBooking.addQuery('booking_start', '<=', current.getValue('booking_end'))
    filter.addOrCondition('booking_end', '>=', current.getValue('booking_start'))
    
    conflictingBooking.query()
    if (conflictingBooking.next()) {
        gs.addErrorMessage('This facility is already booked during the requested time period')
        current.setAbortAction(true)
        return
    }
    
    gs.addInfoMessage('Booking validation completed successfully')
}

export function sendBookingNotification(current, previous) {
    const facilityName = current.getDisplayValue('facility')
    const bookedBy = current.getDisplayValue('booked_by')
    const bookingStart = current.getDisplayValue('booking_start')
    const status = current.getDisplayValue('status')
    
    if (status === 'approved') {
        gs.addInfoMessage(`Facility booking confirmed: ${facilityName} for ${bookedBy} starting ${bookingStart}`)
    } else if (status === 'rejected') {
        gs.addInfoMessage(`Facility booking rejected: ${facilityName} for ${bookedBy}`)
    }
}