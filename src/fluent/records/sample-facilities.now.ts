import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample facility records
export const conferenceRoomA = Record({
    $id: Now.ID['facility_conf_a'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Conference Room A',
        facility_type: 'conference_room',
        location: 'Floor 1, East Wing',
        capacity: 12,
        description: 'Large conference room with video conferencing capabilities',
        is_bookable: true,
        is_available: true,
        amenities: 'Projector, Video Conferencing, Whiteboard, WiFi'
    }
})

export const conferenceRoomB = Record({
    $id: Now.ID['facility_conf_b'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Conference Room B',
        facility_type: 'conference_room',
        location: 'Floor 2, West Wing',
        capacity: 8,
        description: 'Medium conference room for team meetings',
        is_bookable: true,
        is_available: true,
        amenities: 'TV Screen, Whiteboard, WiFi'
    }
})

export const openWorkArea = Record({
    $id: Now.ID['facility_work_area'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Open Work Area',
        facility_type: 'working_area',
        location: 'Floor 1, Center',
        capacity: 20,
        description: 'Open collaborative workspace',
        is_bookable: true,
        is_available: true,
        amenities: 'Flexible Seating, WiFi, Power Outlets'
    }
})

export const kitchenFacility = Record({
    $id: Now.ID['facility_kitchen'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Office Kitchen',
        facility_type: 'kitchen',
        location: 'Floor 1, North Wing',
        capacity: 10,
        description: 'Shared kitchen and dining area',
        is_bookable: false,
        is_available: true,
        amenities: 'Microwave, Refrigerator, Coffee Machine, Tables'
    }
})

export const receptionArea = Record({
    $id: Now.ID['facility_reception'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Reception Area',
        facility_type: 'reception',
        location: 'Ground Floor, Main Entrance',
        capacity: 6,
        description: 'Main reception and waiting area',
        is_bookable: false,
        is_available: true,
        amenities: 'Seating, WiFi, Reception Desk'
    }
})

export const washroom1 = Record({
    $id: Now.ID['facility_washroom_1'],
    table: 'x_161908_office_fa_facilities',
    data: {
        name: 'Washroom 1F',
        facility_type: 'washroom',
        location: 'Floor 1, South Wing',
        capacity: 2,
        description: 'Washroom facilities on first floor',
        is_bookable: false,
        is_available: true,
        amenities: 'Standard washroom facilities'
    }
})