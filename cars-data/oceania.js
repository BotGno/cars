// The countries of Oceania and their cars, in alphabetical order.
// "page" is the last part of a Wikipedia address. To add a car, copy a model from Germany in europe.js.
// The rules for what goes in are in docs/specs/all-countries.md.
const oceania = [
    {
        name: 'Australia',
        flag: '🇦🇺',
        continent: 'oceania',
        page: 'Automotive_industry_in_Australia',
        brands: [
            {
                name: 'Holden',
                models: [
                    {
                        name: 'Commodore',
                        years: '1978 to 2020',
                        page: 'Holden_Commodore',
                        generations: [
                            { name: 'VB', years: '1978 to 1980', page: 'Holden_Commodore_(VB)' },
                            { name: 'VC', years: '1980 to 1981', page: 'Holden_Commodore_(VC)' },
                            { name: 'VH', years: '1981 to 1984', page: 'Holden_Commodore_(VH)' },
                            { name: 'VK', years: '1984 to 1986', page: 'Holden_Commodore_(VK)' },
                            { name: 'VL', years: '1986 to 1988', page: 'Holden_Commodore_(VL)' },
                            { name: 'VN', years: '1988 to 1997', page: 'Holden_Commodore_(VN)' },
                            { name: 'VP', years: '1991 to 1993', page: 'Holden_Commodore_(VP)' },
                            { name: 'VR', years: '1993 to 1995', page: 'Holden_Commodore_(VR)' },
                            { name: 'VS', years: '1995 to 2000', page: 'Holden_Commodore_(VS)' },
                            { name: 'VT', years: '1997 to 2000', page: 'Holden_Commodore_(VT)' },
                            { name: 'VX', years: '2000 to 2003', page: 'Holden_Commodore_(VX)' },
                            { name: 'VY', years: '2002 to 2004', page: 'Holden_Commodore_(VY)' },
                            { name: 'VZ', years: '2004 to 2007', page: 'Holden_Commodore_(VZ)' },
                            { name: 'VE', years: '2006 to 2013', page: 'Holden_Commodore_(VE)' },
                            { name: 'VF', years: '2013 to 2017', page: 'Holden_Commodore_(VF)' },
                            { name: 'ZB', years: '2018 to 2020', page: 'Holden_Commodore_(ZB)' }
                        ]
                    },
                    {
                        name: 'Kingswood',
                        years: '1968 to 1985',
                        page: 'Holden_Kingswood',
                        generations: [
                            { name: 'HK', years: '1968 to 1969', page: 'Holden_HK' },
                            { name: 'HT', years: '1969 to 1970', page: 'Holden_HT' },
                            { name: 'HG', years: '1970 to 1971', page: 'Holden_HG' },
                            { name: 'HQ', years: '1971 to 1974', page: 'Holden_HQ' },
                            { name: 'HJ', years: '1974 to 1976', page: 'Holden_HJ' },
                            { name: 'HX', years: '1976 to 1977', page: 'Holden_HX' },
                            { name: 'HZ', years: '1977 to 1980', page: 'Holden_HZ' },
                            { name: 'WB', years: '1980 to 1985', page: 'Holden_WB' }
                        ]
                    },
                    {
                        name: 'Monaro',
                        years: '1968 to 2006',
                        page: 'Holden_Monaro',
                        generations: []
                    }
                ]
            },
            {
                name: 'HSV',
                models: [
                    {
                        name: 'ClubSport',
                        years: '1990 to 2017',
                        page: 'HSV_ClubSport',
                        generations: []
                    },
                    {
                        name: 'Maloo',
                        years: '1990 to 2017',
                        page: 'HSV_Maloo',
                        generations: []
                    },
                    {
                        name: 'GTS',
                        years: '1992 to 2017',
                        page: 'HSV_GTS',
                        generations: []
                    }
                ]
            },
            {
                name: 'FPV',
                models: [
                    {
                        name: 'GT',
                        years: '2004 to 2014',
                        page: 'FPV_GT',
                        generations: []
                    },
                    {
                        name: 'Pursuit',
                        years: '2003 to 2014',
                        page: 'FPV_Pursuit',
                        generations: []
                    },
                    {
                        name: 'F6',
                        years: '2004 to 2014',
                        page: 'FPV_F6',
                        generations: []
                    }
                ]
            },
            {
                name: 'Bolwell',
                models: [
                    {
                        name: 'Nagari',
                        years: '1970 to 1974',
                        page: 'Bolwell_Nagari',
                        generations: []
                    }
                ]
            },
            {
                name: 'Purvis',
                models: [
                    {
                        name: 'Eureka',
                        years: '1974 to 1991',
                        page: 'Purvis_Eureka',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Fiji',
        flag: '🇫🇯',
        continent: 'oceania',
        page: 'Fiji',
        brands: []
    },
    {
        name: 'Kiribati',
        flag: '🇰🇮',
        continent: 'oceania',
        page: 'Kiribati',
        brands: []
    },
    {
        name: 'Marshall Islands',
        flag: '🇲🇭',
        continent: 'oceania',
        page: 'Marshall_Islands',
        brands: []
    },
    {
        name: 'Micronesia',
        flag: '🇫🇲',
        continent: 'oceania',
        page: 'Federated_States_of_Micronesia',
        brands: []
    },
    {
        name: 'Nauru',
        flag: '🇳🇷',
        continent: 'oceania',
        page: 'Nauru',
        brands: []
    },
    {
        name: 'New Zealand',
        flag: '🇳🇿',
        continent: 'oceania',
        page: 'Automotive_industry_in_New_Zealand',
        brands: [
            {
                name: 'Motor Holdings',
                models: [
                    {
                        name: 'Trekka',
                        years: '1966 to 1972',
                        page: 'Trekka',
                        generations: []
                    }
                ]
            },
            {
                name: 'Fraser',
                models: [
                    {
                        name: 'Clubman',
                        years: '1988 to today',
                        page: 'Fraser_Clubman',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Palau',
        flag: '🇵🇼',
        continent: 'oceania',
        page: 'Palau',
        brands: []
    },
    {
        name: 'Papua New Guinea',
        flag: '🇵🇬',
        continent: 'oceania',
        page: 'Papua_New_Guinea',
        brands: []
    },
    {
        name: 'Samoa',
        flag: '🇼🇸',
        continent: 'oceania',
        page: 'Samoa',
        brands: []
    },
    {
        name: 'Solomon Islands',
        flag: '🇸🇧',
        continent: 'oceania',
        page: 'Solomon_Islands',
        brands: []
    },
    {
        name: 'Tonga',
        flag: '🇹🇴',
        continent: 'oceania',
        page: 'Tonga',
        brands: []
    },
    {
        name: 'Tuvalu',
        flag: '🇹🇻',
        continent: 'oceania',
        page: 'Tuvalu',
        brands: []
    },
    {
        name: 'Vanuatu',
        flag: '🇻🇺',
        continent: 'oceania',
        page: 'Vanuatu',
        brands: []
    }
];
