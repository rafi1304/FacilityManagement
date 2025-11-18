import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '8f3c8f9993117210f812f0ba2bba100b': {
                        table: 'sys_scope_privilege'
                        id: '8f3c8f9993117210f812f0ba2bba100b'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '9233218d0331491a8f0e82cf2e8667c6'
                    }
                    booking_notification: {
                        table: 'sys_script'
                        id: '3c6899987a8244ffb9b1f8a1e22844ee'
                    }
                    booking_validation: {
                        table: 'sys_script'
                        id: '8904f47cb04b41589267db7ee4a40f49'
                    }
                    facility_booking_ui: {
                        table: 'sys_ui_page'
                        id: '258d91fde58b462c829b586150b7a741'
                    }
                    facility_conf_a: {
                        table: 'x_161908_office_fa_facilities'
                        id: '69d8595908924b449c6f3155301b9b8e'
                    }
                    facility_conf_b: {
                        table: 'x_161908_office_fa_facilities'
                        id: 'e4d0e14a461348948ee2dfac5043ec3d'
                    }
                    facility_kitchen: {
                        table: 'x_161908_office_fa_facilities'
                        id: 'c23c66110335406980f42e956a9a953f'
                    }
                    facility_reception: {
                        table: 'x_161908_office_fa_facilities'
                        id: 'be2689b320634e0da0357a51c4c0a37a'
                    }
                    facility_washroom_1: {
                        table: 'x_161908_office_fa_facilities'
                        id: '66c85fe69eb245ec8a7f8f6fe13c9fc6'
                    }
                    facility_work_area: {
                        table: 'x_161908_office_fa_facilities'
                        id: '46b8588024154809b8240c04523d3329'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '6ef3bc483f6b4f2f9be799eaea927d77'
                    }
                    'src_server_booking-validation_js': {
                        table: 'sys_module'
                        id: 'ca59c00fca904d69bdb084f13ab8811c'
                    }
                    'x_161908_office_fa/main': {
                        table: 'sys_ux_lib_asset'
                        id: '934f40ec675e423e83180d56db2eef5d'
                        deleted: true
                    }
                    'x_161908_office_fa/main.js.map': {
                        table: 'sys_ux_lib_asset'
                        id: 'b11c901fd03a41e9b4fd614b06c1e9ce'
                        deleted: true
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '07149ba1633a457d8e88fbb6491c5dc8'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0bdde75f9d8b419aae2ba861800cdb8f'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ca349d9856e4f5990a6ebe4e45a6924'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '12872c0bdcff45afa35f918c1c2968e7'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'approved_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13a67bc9a8204731a87fcfa14a312d00'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'facility'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13e02266ca954d1386889c3adcd07a8d'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1a02e8f4421f4246ba72c47dae52b575'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'approved_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2110ea7492cf4b61ac6e367d939a2acb'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'maintenance_contact'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2383c264da9945fa82bb2786773d8bec'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booked_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '23f5c90b0538404ea39576083b1d669a'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            value: 'rejected'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '278bd6ce9a1d4c4fbc3d547e83121f33'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'capacity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2db7398658e34f3daed9da24766246b2'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'number_of_attendees'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '30fb9f137f1b47b9b788bbdda06edcfe'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31570bcc46bf4f84b9466605363406e2'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31b1f440264e4a5c8451af88302ca03a'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'is_available'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3324d7d446224510be9d55600fed021d'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'is_bookable'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3bdcf067e4ca4e619f88f805e7710b4d'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'is_bookable'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3dcfb1ca6e294e1fbc93ab163e90205d'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3e58f1fc3cc2494984af4f3e1ccda731'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '44256cf130294956918280b1fd6bda60'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '489db553d9034ab2ab2150337d4fa41b'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booked_by'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4a367856df02405d9b679366e6e4fc2e'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'other'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4bd8635c887541579567c565836dead4'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ed3fafac87045ccb6cb9937e7faca33'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booking_start'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5f8f7b5ef5614c81a13fd76b9fd3d62c'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64ae20098cd04d9e9b0f7c0a36107ec7'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '677ee7c8ae314573b0190332d13a0d7c'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '69b1a479c8924619885fa2c2a4bbb70b'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a324e84fc044f029266add984057fe1'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6d8316ef3caa42ffa1c44048b09a3b36'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'conference_room'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6e6819b1df754f1c841cecbfd513b937'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            value: 'requested'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6f780c93bba1479f9e82b125e8d1bb2a'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '713d8ae9198445d8a796598993a8ea13'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'facility'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '73cec90d5d90469f869e1b41ce4b17ed'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booking_start'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '73e4874ebb964f7fa78d68927a63fa8e'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'reception'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8179196b4c5e435b8c4f3be5bd636b76'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booking_end'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8977f04005504266bbac166737fe9b80'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'amenities'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '8d29d3c246de4b2aa01c2a785ea5c478'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96bf036c94d04052bdd1b97750a4341a'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'amenities'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9759e5440b0d48dd8d58b1c5b0d030d2'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a964ce4108a14bb4b2af1576b48bf312'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b06dab3e752943959a2b233f69901882'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            value: 'cancelled'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b79028fccf6942d2a594a91d8438d80d'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'special_requirements'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ba6a49b77bfb477d9debca6d8da58473'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'working_area'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb066f3afa4f40e8b387503e651f50fe'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'capacity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bc34da5f641643d78f8ff696a6b072ab'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            value: 'approved'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3c50ef68e3a4679bf58a3bbf5628da6'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'number_of_attendees'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c97259f764bf4d369a60a9d93c94754a'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'washroom'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca0aacb49e2542d1b3bea9e690900d13'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'purpose'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'cdb1136e05c44be7b7d494218f13a4f1'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'ce757db8d14a47b78a7669b672f938e6'
                        key: {
                            name: 'x_161908_office_fa.facility_admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd55dba3bf07049c79bdbc2a4dc6609f8'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd68fce71b8c64c208f99170169d916dc'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'purpose'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd93bfa8b12664190a39afc9b0b38228b'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'facility_type'
                            value: 'kitchen'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dc924256a4dc421d94e716c7e3812bcb'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'booking_end'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e8d368636c6c46f895b2ba30a2db274c'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'is_available'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f0590745a81d42718f4073ff49581093'
                        key: {
                            name: 'x_161908_office_fa.facility_user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f50d48f37eef4e079efa7be6780e2b19'
                        key: {
                            name: 'x_161908_office_fa_facilities'
                            element: 'maintenance_contact'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fab7c56bec0a4b459c41e0c97de449a9'
                        key: {
                            name: 'x_161908_office_fa_bookings'
                            element: 'special_requirements'
                        }
                    },
                ]
            }
        }
    }
}
