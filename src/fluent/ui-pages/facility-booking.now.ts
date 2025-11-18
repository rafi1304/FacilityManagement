import '@servicenow/sdk/global'
import { UiPage } from '@servicenow/sdk/core'
import facilityBookingPage from '../../client/index.html'

export const facilityBookingUIPage = UiPage({
    $id: Now.ID['facility_booking_ui'],
    endpoint: 'x_161908_office_fa_facility_booking.do',
    description: 'Facility booking system with React UI for office facility management',
    category: 'general',
    html: facilityBookingPage,
    direct: true
})