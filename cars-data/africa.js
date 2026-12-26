// The countries of Africa and their cars, in alphabetical order.
// "page" is the last part of a Wikipedia address. To add a car, copy a model from Germany in europe.js.
// The rules for what goes in are in docs/specs/all-countries.md.
const africa = [
    {
        name: 'Algeria',
        flag: '🇩🇿',
        continent: 'africa',
        page: 'Algeria',
        brands: []
    },
    {
        name: 'Angola',
        flag: '🇦🇴',
        continent: 'africa',
        page: 'Angola',
        brands: []
    },
    {
        name: 'Benin',
        flag: '🇧🇯',
        continent: 'africa',
        page: 'Benin',
        brands: []
    },
    {
        name: 'Botswana',
        flag: '🇧🇼',
        continent: 'africa',
        page: 'Botswana',
        brands: []
    },
    {
        name: 'Burkina Faso',
        flag: '🇧🇫',
        continent: 'africa',
        page: 'Burkina_Faso',
        brands: []
    },
    {
        name: 'Burundi',
        flag: '🇧🇮',
        continent: 'africa',
        page: 'Burundi',
        brands: []
    },
    {
        name: 'Cameroon',
        flag: '🇨🇲',
        continent: 'africa',
        page: 'Cameroon',
        brands: []
    },
    {
        name: 'Cape Verde',
        flag: '🇨🇻',
        continent: 'africa',
        page: 'Cape_Verde',
        brands: []
    },
    {
        name: 'Central African Republic',
        flag: '🇨🇫',
        continent: 'africa',
        page: 'Central_African_Republic',
        brands: []
    },
    {
        name: 'Chad',
        flag: '🇹🇩',
        continent: 'africa',
        page: 'Chad',
        brands: []
    },
    {
        name: 'Comoros',
        flag: '🇰🇲',
        continent: 'africa',
        page: 'Comoros',
        brands: []
    },
    {
        name: 'Democratic Republic of the Congo',
        flag: '🇨🇩',
        continent: 'africa',
        page: 'Democratic_Republic_of_the_Congo',
        brands: []
    },
    {
        name: 'Djibouti',
        flag: '🇩🇯',
        continent: 'africa',
        page: 'Djibouti',
        brands: []
    },
    {
        name: 'Egypt',
        flag: '🇪🇬',
        continent: 'africa',
        page: 'Automotive_industry_in_Egypt',
        brands: [
            {
                name: 'Nasr',
                models: [
                    {
                        name: 'Sahin',
                        years: '1991 to 2009',
                        page: 'El_Nasr_Automotive_Manufacturing_Company',
                        generations: []
                    }
                ]
            },
            {
                name: 'Speranza',
                models: [
                    {
                        name: 'A516',
                        years: '2006 to 2010',
                        page: 'Speranza_Motors',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Equatorial Guinea',
        flag: '🇬🇶',
        continent: 'africa',
        page: 'Equatorial_Guinea',
        brands: []
    },
    {
        name: 'Eritrea',
        flag: '🇪🇷',
        continent: 'africa',
        page: 'Eritrea',
        brands: []
    },
    {
        name: 'Eswatini',
        flag: '🇸🇿',
        continent: 'africa',
        page: 'Eswatini',
        brands: []
    },
    {
        name: 'Ethiopia',
        flag: '🇪🇹',
        continent: 'africa',
        page: 'Ethiopia',
        brands: [
            {
                name: 'Holland Car',
                models: [
                    {
                        name: 'DOCC',
                        years: '2005 to 2010',
                        page: 'Holland_Car',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Gabon',
        flag: '🇬🇦',
        continent: 'africa',
        page: 'Gabon',
        brands: []
    },
    {
        name: 'Gambia',
        flag: '🇬🇲',
        continent: 'africa',
        page: 'The_Gambia',
        brands: []
    },
    {
        name: 'Ghana',
        flag: '🇬🇭',
        continent: 'africa',
        page: 'Ghana',
        brands: [
            {
                name: 'Kantanka',
                models: [
                    {
                        name: 'Onantefo',
                        years: '2006 to today',
                        page: 'Kantanka_Automobile',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Guinea',
        flag: '🇬🇳',
        continent: 'africa',
        page: 'Guinea',
        brands: []
    },
    {
        name: 'Guinea-Bissau',
        flag: '🇬🇼',
        continent: 'africa',
        page: 'Guinea-Bissau',
        brands: []
    },
    {
        name: 'Ivory Coast',
        flag: '🇨🇮',
        continent: 'africa',
        page: 'Ivory_Coast',
        brands: []
    },
    {
        name: 'Kenya',
        flag: '🇰🇪',
        continent: 'africa',
        page: 'Automotive_industry_in_Kenya',
        brands: [
            {
                name: 'Mobius',
                models: [
                    {
                        name: 'II',
                        years: '2014 to 2016',
                        page: 'Mobius_Motors',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Lesotho',
        flag: '🇱🇸',
        continent: 'africa',
        page: 'Lesotho',
        brands: []
    },
    {
        name: 'Liberia',
        flag: '🇱🇷',
        continent: 'africa',
        page: 'Liberia',
        brands: []
    },
    {
        name: 'Libya',
        flag: '🇱🇾',
        continent: 'africa',
        page: 'Libya',
        brands: []
    },
    {
        name: 'Madagascar',
        flag: '🇲🇬',
        continent: 'africa',
        page: 'Madagascar',
        brands: []
    },
    {
        name: 'Malawi',
        flag: '🇲🇼',
        continent: 'africa',
        page: 'Malawi',
        brands: []
    },
    {
        name: 'Mali',
        flag: '🇲🇱',
        continent: 'africa',
        page: 'Mali',
        brands: []
    },
    {
        name: 'Mauritania',
        flag: '🇲🇷',
        continent: 'africa',
        page: 'Mauritania',
        brands: []
    },
    {
        name: 'Mauritius',
        flag: '🇲🇺',
        continent: 'africa',
        page: 'Mauritius',
        brands: []
    },
    {
        name: 'Morocco',
        flag: '🇲🇦',
        continent: 'africa',
        page: 'Automotive_industry_in_Morocco',
        brands: [
            {
                name: 'Neo Motors',
                models: [
                    {
                        name: 'Neo',
                        years: '2023 to today',
                        page: 'Neo_Motors',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Mozambique',
        flag: '🇲🇿',
        continent: 'africa',
        page: 'Mozambique',
        brands: []
    },
    {
        name: 'Namibia',
        flag: '🇳🇦',
        continent: 'africa',
        page: 'Namibia',
        brands: [
            {
                name: 'Uri',
                models: [
                    {
                        name: 'Desert Runner',
                        years: '2001 to today',
                        page: 'URI_Purposely_Built_Vehicles',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Niger',
        flag: '🇳🇪',
        continent: 'africa',
        page: 'Niger',
        brands: []
    },
    {
        name: 'Nigeria',
        flag: '🇳🇬',
        continent: 'africa',
        page: 'Automotive_industry_in_Nigeria',
        brands: []
    },
    {
        name: 'Republic of the Congo',
        flag: '🇨🇬',
        continent: 'africa',
        page: 'Republic_of_the_Congo',
        brands: []
    },
    {
        name: 'Rwanda',
        flag: '🇷🇼',
        continent: 'africa',
        page: 'Rwanda',
        brands: []
    },
    {
        name: 'São Tomé and Príncipe',
        flag: '🇸🇹',
        continent: 'africa',
        page: 'São_Tomé_and_Príncipe',
        brands: []
    },
    {
        name: 'Senegal',
        flag: '🇸🇳',
        continent: 'africa',
        page: 'Senegal',
        brands: []
    },
    {
        name: 'Seychelles',
        flag: '🇸🇨',
        continent: 'africa',
        page: 'Seychelles',
        brands: []
    },
    {
        name: 'Sierra Leone',
        flag: '🇸🇱',
        continent: 'africa',
        page: 'Sierra_Leone',
        brands: []
    },
    {
        name: 'Somalia',
        flag: '🇸🇴',
        continent: 'africa',
        page: 'Somalia',
        brands: []
    },
    {
        name: 'South Africa',
        flag: '🇿🇦',
        continent: 'africa',
        page: 'Automotive_industry_in_South_Africa',
        brands: [
            {
                name: 'Perana',
                models: [
                    {
                        name: 'Cortina V6',
                        years: '1967 to 1972',
                        page: 'Basil_Green_Motors',
                        generations: []
                    }
                ]
            },
            {
                name: 'Ranger',
                models: [
                    {
                        name: 'A',
                        years: '1968 to 1973',
                        page: 'Ranger_(automobile)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Protea',
                models: [
                    {
                        name: 'Protea',
                        years: '1957 to 1958',
                        page: 'Protea_(car)',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'South Sudan',
        flag: '🇸🇸',
        continent: 'africa',
        page: 'South_Sudan',
        brands: []
    },
    {
        name: 'Sudan',
        flag: '🇸🇩',
        continent: 'africa',
        page: 'Sudan',
        brands: [
            {
                name: 'Giad',
                models: [
                    {
                        name: 'Pickup',
                        years: '2000 to 2008',
                        page: 'Giad_Auto',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Tanzania',
        flag: '🇹🇿',
        continent: 'africa',
        page: 'Tanzania',
        brands: []
    },
    {
        name: 'Togo',
        flag: '🇹🇬',
        continent: 'africa',
        page: 'Togo',
        brands: []
    },
    {
        name: 'Tunisia',
        flag: '🇹🇳',
        continent: 'africa',
        page: 'Tunisia',
        brands: [
            {
                name: 'Wallyscar',
                models: [
                    {
                        name: 'Izis',
                        years: '2008 to 2014',
                        page: 'Wallyscar',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Uganda',
        flag: '🇺🇬',
        continent: 'africa',
        page: 'Uganda',
        brands: []
    },
    {
        name: 'Zambia',
        flag: '🇿🇲',
        continent: 'africa',
        page: 'Zambia',
        brands: []
    },
    {
        name: 'Zimbabwe',
        flag: '🇿🇼',
        continent: 'africa',
        page: 'Zimbabwe',
        brands: []
    }
];
