// The countries of North America and their cars, in alphabetical order.
// "page" is the last part of a Wikipedia address. To add a car, copy a model from Germany in europe.js.
// The rules for what goes in are in docs/specs/all-countries.md.
const northAmerica = [
    {
        name: 'Antigua and Barbuda',
        flag: '🇦🇬',
        continent: 'north-america',
        page: 'Antigua_and_Barbuda',
        brands: []
    },
    {
        name: 'Bahamas',
        flag: '🇧🇸',
        continent: 'north-america',
        page: 'The_Bahamas',
        brands: []
    },
    {
        name: 'Barbados',
        flag: '🇧🇧',
        continent: 'north-america',
        page: 'Barbados',
        brands: []
    },
    {
        name: 'Belize',
        flag: '🇧🇿',
        continent: 'north-america',
        page: 'Belize',
        brands: []
    },
    {
        name: 'Canada',
        flag: '🇨🇦',
        continent: 'north-america',
        page: 'Automotive_industry_in_Canada',
        brands: [
            {
                name: 'Bricklin',
                models: [
                    {
                        name: 'SV-1',
                        years: '1974 to 1976',
                        page: 'Bricklin_SV-1',
                        generations: []
                    }
                ]
            },
            {
                name: 'McLaughlin',
                models: [
                    {
                        name: 'Model F',
                        years: '1907 to 1910',
                        page: 'McLaughlin_Motor_Car_Company',
                        generations: []
                    }
                ]
            },
            {
                name: 'Meteor',
                models: [
                    {
                        name: 'Rideau',
                        years: '1954 to 1976',
                        page: 'Meteor_Rideau',
                        generations: []
                    }
                ]
            },
            {
                name: 'Acadian',
                models: [
                    {
                        name: 'Beaumont',
                        years: '1962 to 1969',
                        page: 'Beaumont_(automobile)',
                        generations: []
                    }
                ]
            },
            {
                name: 'ElectraMeccanica',
                models: [
                    {
                        name: 'Solo',
                        years: '2018 to 2023',
                        page: 'ElectraMeccanica_Solo',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Costa Rica',
        flag: '🇨🇷',
        continent: 'north-america',
        page: 'Costa_Rica',
        brands: []
    },
    {
        name: 'Cuba',
        flag: '🇨🇺',
        continent: 'north-america',
        page: 'Cuba',
        brands: []
    },
    {
        name: 'Dominica',
        flag: '🇩🇲',
        continent: 'north-america',
        page: 'Dominica',
        brands: []
    },
    {
        name: 'Dominican Republic',
        flag: '🇩🇴',
        continent: 'north-america',
        page: 'Dominican_Republic',
        brands: []
    },
    {
        name: 'El Salvador',
        flag: '🇸🇻',
        continent: 'north-america',
        page: 'El_Salvador',
        brands: []
    },
    {
        name: 'Grenada',
        flag: '🇬🇩',
        continent: 'north-america',
        page: 'Grenada',
        brands: []
    },
    {
        name: 'Guatemala',
        flag: '🇬🇹',
        continent: 'north-america',
        page: 'Guatemala',
        brands: []
    },
    {
        name: 'Haiti',
        flag: '🇭🇹',
        continent: 'north-america',
        page: 'Haiti',
        brands: []
    },
    {
        name: 'Honduras',
        flag: '🇭🇳',
        continent: 'north-america',
        page: 'Honduras',
        brands: []
    },
    {
        name: 'Jamaica',
        flag: '🇯🇲',
        continent: 'north-america',
        page: 'Jamaica',
        brands: []
    },
    {
        name: 'Mexico',
        flag: '🇲🇽',
        continent: 'north-america',
        page: 'Automotive_industry_in_Mexico',
        brands: [
            {
                name: 'VAM',
                models: [
                    {
                        name: 'Lerma',
                        years: '1981 to 1983',
                        page: 'VAM_Lerma',
                        generations: []
                    }
                ]
            },
            {
                name: 'Mastretta',
                models: [
                    {
                        name: 'MXT',
                        years: '2011 to 2014',
                        page: 'Mastretta_MXT',
                        generations: []
                    }
                ]
            },
            {
                name: 'VUHL',
                models: [
                    {
                        name: '05',
                        years: '2015 to 2020',
                        page: 'VUHL_05',
                        generations: []
                    }
                ]
            },
            {
                name: 'Zacua',
                models: [
                    {
                        name: 'MX3',
                        years: '2017 to today',
                        page: 'Zacua_MX3',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Nicaragua',
        flag: '🇳🇮',
        continent: 'north-america',
        page: 'Nicaragua',
        brands: []
    },
    {
        name: 'Panama',
        flag: '🇵🇦',
        continent: 'north-america',
        page: 'Panama',
        brands: []
    },
    {
        name: 'Saint Kitts and Nevis',
        flag: '🇰🇳',
        continent: 'north-america',
        page: 'Saint_Kitts_and_Nevis',
        brands: []
    },
    {
        name: 'Saint Lucia',
        flag: '🇱🇨',
        continent: 'north-america',
        page: 'Saint_Lucia',
        brands: []
    },
    {
        name: 'Saint Vincent and the Grenadines',
        flag: '🇻🇨',
        continent: 'north-america',
        page: 'Saint_Vincent_and_the_Grenadines',
        brands: []
    },
    {
        name: 'Trinidad and Tobago',
        flag: '🇹🇹',
        continent: 'north-america',
        page: 'Trinidad_and_Tobago',
        brands: []
    },
    {
        name: 'United States',
        flag: '🇺🇸',
        continent: 'north-america',
        page: 'Automotive_industry_in_the_United_States',
        brands: [
            {
                name: 'Ford',
                models: [
                    {
                        name: 'Mustang',
                        years: '1964 to today',
                        page: 'Ford_Mustang',
                        generations: [
                            { name: 'First', years: '1964 to 1973', page: 'Ford_Mustang_(first_generation)' },
                            { name: 'Second', years: '1973 to 1978', page: 'Ford_Mustang_(second_generation)' },
                            { name: 'Third', years: '1978 to 1993', page: 'Ford_Mustang_(third_generation)' },
                            { name: 'Fourth', years: '1993 to 2004', page: 'Ford_Mustang_(fourth_generation)' },
                            { name: 'Fifth', years: '2004 to 2014', page: 'Ford_Mustang_(fifth_generation)' },
                            { name: 'Sixth', years: '2014 to 2023', page: 'Ford_Mustang_(sixth_generation)' },
                            { name: 'Seventh', years: '2023 to today', page: 'Ford_Mustang_(seventh_generation)' }
                        ]
                    },
                    {
                        name: 'Model T',
                        years: '1908 to 1927',
                        page: 'Ford_Model_T',
                        generations: []
                    },
                    {
                        name: 'F-Series',
                        years: '1947 to today',
                        page: 'Ford_F-Series',
                        generations: [
                            { name: 'First', years: '1947 to 1952', page: 'Ford_F-Series_(first_generation)' },
                            { name: 'Second', years: '1952 to 1962', page: 'Ford_F-Series_(second_generation)' },
                            { name: 'Third', years: '1957 to 1971', page: 'Ford_F-Series_(third_generation)' },
                            { name: 'Fourth', years: '1960 to 1966', page: 'Ford_F-Series_(fourth_generation)' },
                            { name: 'Fifth', years: '1966 to 1992', page: 'Ford_F-Series_(fifth_generation)' },
                            { name: 'Sixth', years: '1972 to 1981', page: 'Ford_F-Series_(sixth_generation)' },
                            { name: 'Seventh', years: '1979 to 1990', page: 'Ford_F-Series_(seventh_generation)' },
                            { name: 'Eighth', years: '1986 to 1995', page: 'Ford_F-Series_(eighth_generation)' },
                            { name: 'Ninth', years: '1991 to 1997', page: 'Ford_F-Series_(ninth_generation)' },
                            { name: 'Tenth', years: '1995 to 2009', page: 'Ford_F-Series_(tenth_generation)' },
                            { name: 'Eleventh', years: '2003 to 2008', page: 'Ford_F-Series_(eleventh_generation)' },
                            { name: 'Twelfth', years: '2008 to 2014', page: 'Ford_F-Series_(twelfth_generation)' },
                            { name: 'Thirteenth', years: '2014 to 2020', page: 'Ford_F-Series_(thirteenth_generation)' },
                            { name: 'Fourteenth', years: '2020 to today', page: 'Ford_F-Series_(fourteenth_generation)' }
                        ]
                    }
                ]
            },
            {
                name: 'Chevrolet',
                models: [
                    {
                        name: 'Corvette',
                        years: '1953 to today',
                        page: 'Chevrolet_Corvette',
                        generations: [
                            { name: 'C1', years: '1953 to 1962', page: 'Chevrolet_Corvette_(C1)' },
                            { name: 'C2', years: '1962 to 1967', page: 'Chevrolet_Corvette_(C2)' },
                            { name: 'C3', years: '1967 to 1982', page: 'Chevrolet_Corvette_(C3)' },
                            { name: 'C4', years: '1983 to 1996', page: 'Chevrolet_Corvette_(C4)' },
                            { name: 'C5', years: '1996 to 2004', page: 'Chevrolet_Corvette_(C5)' },
                            { name: 'C6', years: '2004 to 2013', page: 'Chevrolet_Corvette_(C6)' },
                            { name: 'C7', years: '2013 to 2019', page: 'Chevrolet_Corvette_(C7)' },
                            { name: 'C8', years: '2020 to today', page: 'Chevrolet_Corvette_(C8)' }
                        ]
                    },
                    {
                        name: 'Camaro',
                        years: '1966 to 2023',
                        page: 'Chevrolet_Camaro',
                        generations: [
                            { name: 'First', years: '1966 to 1969', page: 'Chevrolet_Camaro_(first_generation)' },
                            { name: 'Second', years: '1970 to 1981', page: 'Chevrolet_Camaro_(second_generation)' },
                            { name: 'Third', years: '1981 to 1992', page: 'Chevrolet_Camaro_(third_generation)' },
                            { name: 'Fourth', years: '1992 to 2002', page: 'Chevrolet_Camaro_(fourth_generation)' },
                            { name: 'Fifth', years: '2009 to 2015', page: 'Chevrolet_Camaro_(fifth_generation)' },
                            { name: 'Sixth', years: '2015 to 2023', page: 'Chevrolet_Camaro_(sixth_generation)' }
                        ]
                    },
                    {
                        name: 'Impala',
                        years: '1957 to 2020',
                        page: 'Chevrolet_Impala',
                        generations: [
                            { name: 'Fourth', years: '1964 to 1970', page: 'Chevrolet_Impala_(fourth_generation)' },
                            { name: 'Fifth', years: '1970 to 1976', page: 'Chevrolet_Impala_(fifth_generation)' }
                        ]
                    }
                ]
            },
            {
                name: 'Jeep',
                models: [
                    {
                        name: 'Wrangler',
                        years: '1986 to today',
                        page: 'Jeep_Wrangler',
                        generations: [
                            { name: 'YJ', years: '1986 to 2001', page: 'Jeep_Wrangler_(YJ)' },
                            { name: 'TJ', years: '1996 to 2006', page: 'Jeep_Wrangler_(TJ)' },
                            { name: 'JK', years: '2006 to 2018', page: 'Jeep_Wrangler_(JK)' },
                            { name: 'JL', years: '2017 to today', page: 'Jeep_Wrangler_(JL)' }
                        ]
                    },
                    {
                        name: 'Cherokee',
                        years: '1974 to today',
                        page: 'Jeep_Cherokee',
                        generations: [
                            { name: 'SJ', years: '1974 to 1983', page: 'Jeep_Cherokee_(SJ)' },
                            { name: 'XJ', years: '1983 to 2014', page: 'Jeep_Cherokee_(XJ)' },
                            { name: 'KJ', years: '2001 to 2007', page: 'Jeep_Liberty_(KJ)' },
                            { name: 'KK', years: '2007 to 2012', page: 'Jeep_Liberty_(KK)' },
                            { name: 'KL', years: '2013 to 2023', page: 'Jeep_Cherokee_(KL)' },
                            { name: 'KM', years: '2025 to today', page: 'Jeep_Cherokee_(KM)' }
                        ]
                    },
                    {
                        name: 'Grand Cherokee',
                        years: '1992 to today',
                        page: 'Jeep_Grand_Cherokee',
                        generations: [
                            { name: 'ZJ', years: '1992 to 1998', page: 'Jeep_Grand_Cherokee_(ZJ)' },
                            { name: 'WJ', years: '1998 to 2005', page: 'Jeep_Grand_Cherokee_(WJ)' },
                            { name: 'WK', years: '2004 to 2010', page: 'Jeep_Grand_Cherokee_(WK)' },
                            { name: 'WK2', years: '2010 to 2022', page: 'Jeep_Grand_Cherokee_(WK2)' }
                        ]
                    }
                ]
            },
            {
                name: 'Dodge',
                models: [
                    {
                        name: 'Challenger',
                        years: '1969 to 2023',
                        page: 'Dodge_Challenger',
                        generations: [
                            { name: '1970', years: '1969 to 1974', page: 'Dodge_Challenger_(1970)' },
                            { name: '2008', years: '2008 to 2023', page: 'Dodge_Challenger_(2008)' }
                        ]
                    },
                    {
                        name: 'Viper',
                        years: '1991 to 2017',
                        page: 'Dodge_Viper',
                        generations: [
                            { name: 'SR I', years: '1991 to 1995', page: 'Dodge_Viper_(SR_I)' },
                            { name: 'SR II', years: '1995 to 2002', page: 'Dodge_Viper_(SR_II)' },
                            { name: 'ZB I', years: '2002 to 2006', page: 'Dodge_Viper_(ZB_I)' },
                            { name: 'ZB II', years: '2007 to 2010', page: 'Dodge_Viper_(ZB_II)' },
                            { name: 'VX I', years: '2012 to 2017', page: 'Dodge_Viper_(VX_I)' }
                        ]
                    },
                    {
                        name: 'Caravan',
                        years: '1983 to 2020',
                        page: 'Dodge_Caravan',
                        generations: [
                            { name: 'S', years: '1983 to 1990', page: 'Chrysler_minivans_(S)' },
                            { name: 'AS', years: '1990 to 1995', page: 'Chrysler_minivans_(AS)' },
                            { name: 'NS', years: '1995 to 2002', page: 'Chrysler_minivans_(NS)' },
                            { name: 'RS', years: '2000 to 2010', page: 'Chrysler_minivans_(RS)' },
                            { name: 'RT', years: '2007 to 2020', page: 'Chrysler_minivans_(RT)' }
                        ]
                    }
                ]
            },
            {
                name: 'Tesla',
                models: [
                    {
                        name: 'Model S',
                        years: '2012 to 2026',
                        page: 'Tesla_Model_S',
                        generations: []
                    },
                    {
                        name: 'Model 3',
                        years: '2017 to today',
                        page: 'Tesla_Model_3',
                        generations: []
                    },
                    {
                        name: 'Model Y',
                        years: '2020 to today',
                        page: 'Tesla_Model_Y',
                        generations: []
                    }
                ]
            }
        ]
    }
];
