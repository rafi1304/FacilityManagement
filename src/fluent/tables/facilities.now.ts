import '@servicenow/sdk/global'
import { Table, StringColumn, IntegerColumn, BooleanColumn, ReferenceColumn } from '@servicenow/sdk/core'

// Facilities table to store different office facilities
export const x_161908_office_fa_facilities = Table({
    name: 'x_161908_office_fa_facilities',
    label: 'Facilities',
    schema: {
        name: StringColumn({ 
            label: 'Facility Name',
            maxLength: 100,
            mandatory: true
        }),
        facility_type: StringColumn({
            label: 'Facility Type',
            choices: {
                conference_room: { label: 'Conference Room', sequence: 0 },
                working_area: { label: 'Working Area', sequence: 1 },
                kitchen: { label: 'Kitchen', sequence: 2 },
                washroom: { label: 'Washroom', sequence: 3 },
                reception: { label: 'Reception', sequence: 4 },
                other: { label: 'Other', sequence: 5 }
            },
            dropdown: 'dropdown_with_none',
            mandatory: true
        }),
        location: StringColumn({
            label: 'Location',
            maxLength: 100,
            mandatory: true
        }),
        capacity: IntegerColumn({
            label: 'Capacity',
            min: 0,
            max: 50
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 500
        }),
        is_bookable: BooleanColumn({
            label: 'Is Bookable',
            default: true
        }),
        is_available: BooleanColumn({
            label: 'Is Available',
            default: true
        }),
        amenities: StringColumn({
            label: 'Amenities',
            maxLength: 500
        }),
        maintenance_contact: ReferenceColumn({
            label: 'Maintenance Contact',
            referenceTable: 'sys_user'
        })
    },
    display: 'name',
    extensible: true,
    accessible_from: 'public',
    caller_access: 'tracking',
    actions: ['create', 'read', 'update', 'delete'],
    allow_web_service_access: true
})