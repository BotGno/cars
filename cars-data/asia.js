// The countries of Asia and their cars, in alphabetical order.
// "page" is the last part of a Wikipedia address. To add a car, copy a model from Germany in europe.js.
// The rules for what goes in are in docs/specs/all-countries.md.
const asia = [
    {
        name: 'Afghanistan',
        flag: '🇦🇫',
        continent: 'asia',
        page: 'Afghanistan',
        brands: []
    },
    {
        name: 'Armenia',
        flag: '🇦🇲',
        continent: 'asia',
        page: 'Armenia',
        brands: []
    },
    {
        name: 'Azerbaijan',
        flag: '🇦🇿',
        continent: 'asia',
        page: 'Azerbaijan',
        brands: []
    },
    {
        name: 'Bahrain',
        flag: '🇧🇭',
        continent: 'asia',
        page: 'Bahrain',
        brands: []
    },
    {
        name: 'Bangladesh',
        flag: '🇧🇩',
        continent: 'asia',
        page: 'Automotive_industry_in_Bangladesh',
        brands: []
    },
    {
        name: 'Bhutan',
        flag: '🇧🇹',
        continent: 'asia',
        page: 'Bhutan',
        brands: []
    },
    {
        name: 'Brunei',
        flag: '🇧🇳',
        continent: 'asia',
        page: 'Brunei',
        brands: []
    },
    {
        name: 'Cambodia',
        flag: '🇰🇭',
        continent: 'asia',
        page: 'Cambodia',
        brands: []
    },
    {
        name: 'China',
        flag: '🇨🇳',
        continent: 'asia',
        page: 'Automotive_industry_in_China',
        brands: [
            {
                name: 'BYD',
                models: [
                    {
                        name: 'Atto 3',
                        years: '2022 to today',
                        page: 'BYD_Atto_3',
                        generations: []
                    },
                    {
                        name: 'Dolphin',
                        years: '2021 to today',
                        page: 'BYD_Dolphin',
                        generations: []
                    },
                    {
                        name: 'F3',
                        years: '2005 to 2021',
                        page: 'BYD_F3',
                        generations: []
                    }
                ]
            },
            {
                name: 'Geely',
                models: [
                    {
                        name: 'Emgrand',
                        years: '2009 to today',
                        page: 'Geely_Emgrand',
                        generations: []
                    },
                    {
                        name: 'Boyue',
                        years: '2016 to today',
                        page: 'Geely_Boyue',
                        generations: []
                    },
                    {
                        name: 'Panda',
                        years: '2008 to 2016',
                        page: 'Geely_LC',
                        generations: []
                    }
                ]
            },
            {
                name: 'Chery',
                models: [
                    {
                        name: 'QQ3',
                        years: '2003 to today',
                        page: 'Chery_QQ3',
                        generations: []
                    },
                    {
                        name: 'Tiggo 7',
                        years: '2016 to today',
                        page: 'Chery_Tiggo_7',
                        generations: []
                    },
                    {
                        name: 'Tiggo 8',
                        years: '2018 to today',
                        page: 'Chery_Tiggo_8',
                        generations: []
                    }
                ]
            },
            {
                name: 'Haval',
                models: [
                    {
                        name: 'H6',
                        years: '2011 to today',
                        page: 'Haval_H6',
                        generations: []
                    },
                    {
                        name: 'Jolion',
                        years: '2021 to today',
                        page: 'Haval_Jolion',
                        generations: []
                    },
                    {
                        name: 'H9',
                        years: '2014 to today',
                        page: 'Haval_H9',
                        generations: []
                    }
                ]
            },
            {
                name: 'Hongqi',
                models: [
                    {
                        name: 'CA770',
                        years: '1966 to 1981',
                        page: 'Hongqi_CA770',
                        generations: []
                    },
                    {
                        name: 'H9',
                        years: '2020 to today',
                        page: 'Hongqi_H9',
                        generations: []
                    },
                    {
                        name: 'CA72',
                        years: '1958 to 1965',
                        page: 'Hongqi_CA72',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Cyprus',
        flag: '🇨🇾',
        continent: 'asia',
        page: 'Cyprus',
        brands: []
    },
    {
        name: 'East Timor',
        flag: '🇹🇱',
        continent: 'asia',
        page: 'Timor-Leste',
        brands: []
    },
    {
        name: 'Georgia',
        flag: '🇬🇪',
        continent: 'asia',
        page: 'Georgia_(country)',
        brands: []
    },
    {
        name: 'India',
        flag: '🇮🇳',
        continent: 'asia',
        page: 'Automotive_industry_in_India',
        brands: [
            {
                name: 'Tata',
                models: [
                    {
                        name: 'Nano',
                        years: '2008 to 2018',
                        page: 'Tata_Nano',
                        generations: []
                    },
                    {
                        name: 'Nexon',
                        years: '2017 to today',
                        page: 'Tata_Nexon',
                        generations: []
                    },
                    {
                        name: 'Indica',
                        years: '1998 to 2018',
                        page: 'Tata_Indica',
                        generations: []
                    }
                ]
            },
            {
                name: 'Mahindra',
                models: [
                    {
                        name: 'Scorpio',
                        years: '2002 to today',
                        page: 'Mahindra_Scorpio',
                        generations: [
                            { name: 'Scorpio-N', years: '2022 to today', page: 'Mahindra_Scorpio_N' }
                        ]
                    },
                    {
                        name: 'Thar',
                        years: '2010 to today',
                        page: 'Mahindra_Thar',
                        generations: []
                    },
                    {
                        name: 'Bolero',
                        years: '2000 to today',
                        page: 'Mahindra_Bolero',
                        generations: []
                    }
                ]
            },
            {
                name: 'Maruti Suzuki',
                models: [
                    {
                        name: '800',
                        years: '1983 to 2014',
                        page: 'Maruti_800',
                        generations: []
                    },
                    {
                        name: 'Alto',
                        years: '2000 to today',
                        page: 'Maruti_Suzuki_Alto',
                        generations: []
                    },
                    {
                        name: 'Wagon R',
                        years: '1999 to today',
                        page: 'Maruti_Suzuki_Wagon_R',
                        generations: []
                    }
                ]
            },
            {
                name: 'Hindustan',
                models: [
                    {
                        name: 'Ambassador',
                        years: '1957 to 2014',
                        page: 'Hindustan_Ambassador',
                        generations: []
                    },
                    {
                        name: 'Contessa',
                        years: '1984 to 2002',
                        page: 'Hindustan_Contessa',
                        generations: []
                    }
                ]
            },
            {
                name: 'Premier',
                models: [
                    {
                        name: 'Padmini',
                        years: '1964 to 2001',
                        page: 'Premier_Padmini',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Indonesia',
        flag: '🇮🇩',
        continent: 'asia',
        page: 'Automotive_industry_in_Indonesia',
        brands: [
            {
                name: 'Esemka',
                models: [
                    {
                        name: 'Bima',
                        years: '2019 to 2021',
                        page: 'Esemka_Bima',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Iran',
        flag: '🇮🇷',
        continent: 'asia',
        page: 'Automotive_industry_in_Iran',
        brands: [
            {
                name: 'Iran Khodro',
                models: [
                    {
                        name: 'Paykan',
                        years: '1967 to 2014',
                        page: 'Paykan',
                        generations: []
                    },
                    {
                        name: 'Samand',
                        years: '2001 to 2022',
                        page: 'IKCO_Samand',
                        generations: []
                    },
                    {
                        name: 'Dena',
                        years: '2015 to today',
                        page: 'IKCO_Dena',
                        generations: []
                    }
                ]
            },
            {
                name: 'Saipa',
                models: [
                    {
                        name: 'Tiba',
                        years: '2009 to 2022',
                        page: 'Saipa_Tiba',
                        generations: []
                    },
                    {
                        name: 'Quik',
                        years: '2018 to today',
                        page: 'Saipa_Quik',
                        generations: []
                    },
                    {
                        name: 'Shahin',
                        years: '2020 to today',
                        page: 'Saipa_Shahin',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Iraq',
        flag: '🇮🇶',
        continent: 'asia',
        page: 'Iraq',
        brands: []
    },
    {
        name: 'Israel',
        flag: '🇮🇱',
        continent: 'asia',
        page: 'Israel',
        brands: [
            {
                name: 'Autocars',
                models: [
                    {
                        name: 'Sussita',
                        years: '1960 to 1978',
                        page: 'Sussita_(car)',
                        generations: []
                    },
                    {
                        name: 'Sabra',
                        years: '1961 to 1968',
                        page: 'Sabra_(car)',
                        generations: []
                    }
                ]
            },
            {
                name: 'AIL',
                models: [
                    {
                        name: 'Storm',
                        years: '1990 to today',
                        page: 'AIL_Storm',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Japan',
        flag: '🇯🇵',
        continent: 'asia',
        page: 'Automotive_industry_in_Japan',
        brands: [
            {
                name: 'Toyota',
                models: [
                    {
                        name: 'Corolla',
                        years: '1966 to today',
                        page: 'Toyota_Corolla',
                        generations: [
                            { name: 'E10', years: '1966 to 1970', page: 'Toyota_Corolla_(E10)' },
                            { name: 'E20', years: '1970 to 1978', page: 'Toyota_Corolla_(E20)' },
                            { name: 'E30', years: '1974 to 1981', page: 'Toyota_Corolla_(E30)' },
                            { name: 'E70', years: '1979 to 1987', page: 'Toyota_Corolla_(E70)' },
                            { name: 'E80', years: '1983 to 1990', page: 'Toyota_Corolla_(E80)' },
                            { name: 'E90', years: '1987 to 2006', page: 'Toyota_Corolla_(E90)' },
                            { name: 'E100', years: '1991 to 2002', page: 'Toyota_Corolla_(E100)' },
                            { name: 'E110', years: '1995 to 2002', page: 'Toyota_Corolla_(E110)' },
                            { name: 'E120', years: '2000 to 2017', page: 'Toyota_Corolla_(E120)' },
                            { name: 'E140', years: '2006 to 2020', page: 'Toyota_Corolla_(E140)' },
                            { name: 'E160', years: '2012 to 2025', page: 'Toyota_Corolla_(E160)' },
                            { name: 'E170', years: '2013 to today', page: 'Toyota_Corolla_(E170)' },
                            { name: 'E210', years: '2018 to today', page: 'Toyota_Corolla_(E210)' }
                        ]
                    },
                    {
                        name: 'Camry',
                        years: '1982 to today',
                        page: 'Toyota_Camry',
                        generations: [
                            { name: 'XV10', years: '1991 to 2002', page: 'Toyota_Camry_(XV10)' },
                            { name: 'XV20', years: '1996 to 2002', page: 'Toyota_Camry_(XV20)' },
                            { name: 'XV30', years: '2001 to 2006', page: 'Toyota_Camry_(XV30)' },
                            { name: 'XV40', years: '2006 to 2011', page: 'Toyota_Camry_(XV40)' },
                            { name: 'XV50', years: '2011 to 2020', page: 'Toyota_Camry_(XV50)' },
                            { name: 'XV70', years: '2017 to 2024', page: 'Toyota_Camry_(XV70)' },
                            { name: 'XV80', years: '2023 to today', page: 'Toyota_Camry_(XV80)' }
                        ]
                    },
                    {
                        name: 'Land Cruiser',
                        years: '1951 to today',
                        page: 'Toyota_Land_Cruiser',
                        generations: [
                            { name: 'J40', years: '1960 to 2001', page: 'Toyota_Land_Cruiser_(J40)' },
                            { name: 'J70', years: '1984 to today', page: 'Toyota_Land_Cruiser_(J70)' }
                        ]
                    }
                ]
            },
            {
                name: 'Honda',
                models: [
                    {
                        name: 'Civic',
                        years: '1972 to today',
                        page: 'Honda_Civic',
                        generations: [
                            { name: 'First', years: '1972 to 1979', page: 'Honda_Civic_(first_generation)' },
                            { name: 'Second', years: '1979 to 1983', page: 'Honda_Civic_(second_generation)' },
                            { name: 'Third', years: '1983 to 1987', page: 'Honda_Civic_(third_generation)' },
                            { name: 'Fourth', years: '1987 to 1996', page: 'Honda_Civic_(fourth_generation)' },
                            { name: 'Fifth', years: '1991 to 1995', page: 'Honda_Civic_(fifth_generation)' },
                            { name: 'Sixth', years: '1995 to 2000', page: 'Honda_Civic_(sixth_generation)' },
                            { name: 'Seventh', years: '2000 to 2005', page: 'Honda_Civic_(seventh_generation)' },
                            { name: 'Eighth', years: '2005 to 2016', page: 'Honda_Civic_(eighth_generation)' },
                            { name: 'Ninth', years: '2011 to 2017', page: 'Honda_Civic_(ninth_generation)' },
                            { name: 'Tenth', years: '2016 to 2021', page: 'Honda_Civic_(tenth_generation)' },
                            { name: 'Eleventh', years: '2021 to today', page: 'Honda_Civic_(eleventh_generation)' }
                        ]
                    },
                    {
                        name: 'Accord',
                        years: '1976 to today',
                        page: 'Honda_Accord',
                        generations: [
                            { name: 'Sixth', years: '1997 to 2002', page: 'Honda_Accord_(sixth_generation)' },
                            { name: 'Seventh (North America)', years: '2002 to 2008', page: 'Honda_Accord_(North_America_seventh_generation)' },
                            { name: 'Seventh (Japan and Europe)', years: '2002 to 2008', page: 'Honda_Accord_(Japan_and_Europe_seventh_generation)' },
                            { name: 'Eighth (North America)', years: '2007 to 2012', page: 'Honda_Accord_(North_America_eighth_generation)' },
                            { name: 'Eighth (Japan and Europe)', years: '2008 to 2015', page: 'Honda_Accord_(Japan_and_Europe_eighth_generation)' },
                            { name: 'Ninth', years: '2012 to 2019', page: 'Honda_Accord_(ninth_generation)' }
                        ]
                    },
                    {
                        name: 'CR-V',
                        years: '1995 to today',
                        page: 'Honda_CR-V',
                        generations: [
                            { name: 'Third', years: '2006 to 2012', page: 'Honda_CR-V_(third_generation)' },
                            { name: 'Fourth', years: '2011 to 2018', page: 'Honda_CR-V_(fourth_generation)' },
                            { name: 'Fifth', years: '2016 to 2023', page: 'Honda_CR-V_(fifth_generation)' },
                            { name: 'Sixth', years: '2022 to today', page: 'Honda_CR-V_(sixth_generation)' }
                        ]
                    }
                ]
            },
            {
                name: 'Nissan',
                models: [
                    {
                        name: 'Skyline',
                        years: '1957 to today',
                        page: 'Nissan_Skyline',
                        generations: []
                    },
                    {
                        name: 'GT-R',
                        years: '2007 to 2025',
                        page: 'Nissan_GT-R',
                        generations: []
                    },
                    {
                        name: 'Z-car',
                        years: '1969 to today',
                        page: 'Nissan_Z-car',
                        generations: [
                            { name: 'S30', years: '1969 to 1978', page: 'Nissan_Fairlady_Z_(S30)' },
                            { name: 'S130', years: '1978 to 1983', page: 'Nissan_Fairlady_Z_(S130)' },
                            { name: '300ZX', years: '1983 to 2000', page: 'Nissan_300ZX' },
                            { name: '350Z', years: '2002 to 2008', page: 'Nissan_350Z' },
                            { name: '370Z', years: '2008 to 2020', page: 'Nissan_370Z' },
                            { name: 'RZ34', years: '2022 to today', page: 'Nissan_Z_(RZ34)' }
                        ]
                    }
                ]
            },
            {
                name: 'Mazda',
                models: [
                    {
                        name: 'MX-5',
                        years: '1989 to today',
                        page: 'Mazda_MX-5',
                        generations: [
                            { name: 'NA', years: '1989 to 1997', page: 'Mazda_MX-5_(NA)' },
                            { name: 'NB', years: '1998 to 2005', page: 'Mazda_MX-5_(NB)' },
                            { name: 'NC', years: '2005 to 2015', page: 'Mazda_MX-5_(NC)' },
                            { name: 'ND', years: '2015 to today', page: 'Mazda_MX-5_(ND)' }
                        ]
                    },
                    {
                        name: 'RX-7',
                        years: '1978 to 2002',
                        page: 'Mazda_RX-7',
                        generations: []
                    },
                    {
                        name: '3',
                        years: '2003 to today',
                        page: 'Mazda3',
                        generations: []
                    }
                ]
            },
            {
                name: 'Subaru',
                models: [
                    {
                        name: 'Impreza',
                        years: '1992 to today',
                        page: 'Subaru_Impreza',
                        generations: [
                            { name: 'Second', years: '2000 to 2007', page: 'Subaru_Impreza_(second_generation)' }
                        ]
                    },
                    {
                        name: 'Forester',
                        years: '1997 to today',
                        page: 'Subaru_Forester',
                        generations: []
                    },
                    {
                        name: 'Legacy',
                        years: '1989 to 2025',
                        page: 'Subaru_Legacy',
                        generations: [
                            { name: 'First', years: '1989 to 1994', page: 'Subaru_Legacy_(first_generation)' },
                            { name: 'Second', years: '1993 to 1999', page: 'Subaru_Legacy_(second_generation)' },
                            { name: 'Third', years: '1998 to 2004', page: 'Subaru_Legacy_(third_generation)' },
                            { name: 'Fourth', years: '2003 to 2009', page: 'Subaru_Legacy_(fourth_generation)' },
                            { name: 'Fifth', years: '2009 to 2014', page: 'Subaru_Legacy_(fifth_generation)' },
                            { name: 'Sixth', years: '2014 to 2019', page: 'Subaru_Legacy_(sixth_generation)' },
                            { name: 'Seventh', years: '2019 to 2025', page: 'Subaru_Legacy_(seventh_generation)' }
                        ]
                    }
                ]
            }
        ]
    },
    {
        name: 'Jordan',
        flag: '🇯🇴',
        continent: 'asia',
        page: 'Jordan',
        brands: []
    },
    {
        name: 'Kazakhstan',
        flag: '🇰🇿',
        continent: 'asia',
        page: 'Kazakhstan',
        brands: []
    },
    {
        name: 'Kuwait',
        flag: '🇰🇼',
        continent: 'asia',
        page: 'Kuwait',
        brands: []
    },
    {
        name: 'Kyrgyzstan',
        flag: '🇰🇬',
        continent: 'asia',
        page: 'Kyrgyzstan',
        brands: []
    },
    {
        name: 'Laos',
        flag: '🇱🇦',
        continent: 'asia',
        page: 'Laos',
        brands: []
    },
    {
        name: 'Lebanon',
        flag: '🇱🇧',
        continent: 'asia',
        page: 'Lebanon',
        brands: [
            {
                name: 'W Motors',
                models: [
                    {
                        name: 'Lykan HyperSport',
                        years: '2013 to 2018',
                        page: 'W_Motors_Lykan_HyperSport',
                        generations: []
                    },
                    {
                        name: 'Fenyr SuperSport',
                        years: '2019 to today',
                        page: 'W_Motors_Fenyr_SuperSport',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Malaysia',
        flag: '🇲🇾',
        continent: 'asia',
        page: 'Automotive_industry_in_Malaysia',
        brands: [
            {
                name: 'Proton',
                models: [
                    {
                        name: 'Saga',
                        years: '1985 to today',
                        page: 'Proton_Saga',
                        generations: [
                            { name: 'First', years: '1985 to 2008', page: 'Proton_Saga_(first_generation)' },
                            { name: 'Second', years: '2008 to 2016', page: 'Proton_Saga_(second_generation)' },
                            { name: 'Third', years: '2016 to 2025', page: 'Proton_Saga_(third_generation)' },
                            { name: 'Fourth', years: '2025 to today', page: 'Proton_Saga_(fourth_generation)' }
                        ]
                    },
                    {
                        name: 'Wira',
                        years: '1993 to 2009',
                        page: 'Proton_Wira',
                        generations: []
                    },
                    {
                        name: 'Persona',
                        years: '1993 to 2026',
                        page: 'Proton_Persona',
                        generations: [
                            { name: 'Second', years: '2007 to 2016', page: 'Proton_Persona_(2007)' },
                            { name: 'Third', years: '2016 to 2026', page: 'Proton_Persona_(2016)' }
                        ]
                    }
                ]
            },
            {
                name: 'Perodua',
                models: [
                    {
                        name: 'Myvi',
                        years: '2005 to today',
                        page: 'Perodua_Myvi',
                        generations: []
                    },
                    {
                        name: 'Kancil',
                        years: '1994 to 2009',
                        page: 'Perodua_Kancil',
                        generations: []
                    },
                    {
                        name: 'Axia',
                        years: '2014 to today',
                        page: 'Perodua_Axia',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Maldives',
        flag: '🇲🇻',
        continent: 'asia',
        page: 'Maldives',
        brands: []
    },
    {
        name: 'Mongolia',
        flag: '🇲🇳',
        continent: 'asia',
        page: 'Mongolia',
        brands: []
    },
    {
        name: 'Myanmar',
        flag: '🇲🇲',
        continent: 'asia',
        page: 'Myanmar',
        brands: []
    },
    {
        name: 'Nepal',
        flag: '🇳🇵',
        continent: 'asia',
        page: 'Nepal',
        brands: []
    },
    {
        name: 'North Korea',
        flag: '🇰🇵',
        continent: 'asia',
        page: 'Automotive_industry_in_North_Korea',
        brands: [
            {
                name: 'Pyeonghwa',
                models: [
                    {
                        name: 'Hwiparam',
                        years: '2002 to 2006',
                        page: 'Pyeonghwa_Motors',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Oman',
        flag: '🇴🇲',
        continent: 'asia',
        page: 'Oman',
        brands: []
    },
    {
        name: 'Pakistan',
        flag: '🇵🇰',
        continent: 'asia',
        page: 'Automotive_industry_in_Pakistan',
        brands: [
            {
                name: 'Adam',
                models: [
                    {
                        name: 'Revo',
                        years: '2005 to 2006',
                        page: 'Adam_Revo',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Palestine',
        flag: '🇵🇸',
        continent: 'asia',
        page: 'Palestine',
        brands: []
    },
    {
        name: 'Philippines',
        flag: '🇵🇭',
        continent: 'asia',
        page: 'Automotive_industry_in_the_Philippines',
        brands: []
    },
    {
        name: 'Qatar',
        flag: '🇶🇦',
        continent: 'asia',
        page: 'Qatar',
        brands: []
    },
    {
        name: 'Saudi Arabia',
        flag: '🇸🇦',
        continent: 'asia',
        page: 'Saudi_Arabia',
        brands: []
    },
    {
        name: 'Singapore',
        flag: '🇸🇬',
        continent: 'asia',
        page: 'Singapore',
        brands: []
    },
    {
        name: 'South Korea',
        flag: '🇰🇷',
        continent: 'asia',
        page: 'Automotive_industry_in_South_Korea',
        brands: [
            {
                name: 'Hyundai',
                models: [
                    {
                        name: 'Elantra',
                        years: '1990 to today',
                        page: 'Hyundai_Elantra',
                        generations: []
                    },
                    {
                        name: 'Tucson',
                        years: '2004 to today',
                        page: 'Hyundai_Tucson',
                        generations: []
                    },
                    {
                        name: 'Pony',
                        years: '1975 to 1990',
                        page: 'Hyundai_Pony',
                        generations: []
                    }
                ]
            },
            {
                name: 'Kia',
                models: [
                    {
                        name: 'Sportage',
                        years: '1993 to today',
                        page: 'Kia_Sportage',
                        generations: []
                    },
                    {
                        name: 'Sorento',
                        years: '2002 to today',
                        page: 'Kia_Sorento',
                        generations: []
                    },
                    {
                        name: 'Rio',
                        years: '1999 to 2023',
                        page: 'Kia_Rio',
                        generations: []
                    }
                ]
            },
            {
                name: 'Genesis',
                models: [
                    {
                        name: 'G80',
                        years: '2016 to today',
                        page: 'Genesis_G80',
                        generations: []
                    },
                    {
                        name: 'GV80',
                        years: '2020 to today',
                        page: 'Genesis_GV80',
                        generations: []
                    },
                    {
                        name: 'G70',
                        years: '2017 to today',
                        page: 'Genesis_G70',
                        generations: []
                    }
                ]
            },
            {
                name: 'Daewoo',
                models: [
                    {
                        name: 'Lanos',
                        years: '1997 to 2020',
                        page: 'Daewoo_Lanos',
                        generations: []
                    },
                    {
                        name: 'LeMans',
                        years: '1986 to 2016',
                        page: 'Daewoo_LeMans',
                        generations: []
                    },
                    {
                        name: 'Nubira',
                        years: '1997 to 2009',
                        page: 'Daewoo_Nubira',
                        generations: []
                    }
                ]
            },
            {
                name: 'SsangYong',
                models: [
                    {
                        name: 'Rexton',
                        years: '2001 to today',
                        page: 'SsangYong_Rexton',
                        generations: []
                    },
                    {
                        name: 'Korando',
                        years: '1983 to today',
                        page: 'SsangYong_Korando',
                        generations: []
                    },
                    {
                        name: 'Musso',
                        years: '1993 to today',
                        page: 'SsangYong_Musso',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Sri Lanka',
        flag: '🇱🇰',
        continent: 'asia',
        page: 'Sri_Lanka',
        brands: [
            {
                name: 'Micro',
                models: [
                    {
                        name: 'Trend',
                        years: '2003 to today',
                        page: 'Micro_Trend',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Syria',
        flag: '🇸🇾',
        continent: 'asia',
        page: 'Syria',
        brands: []
    },
    {
        name: 'Taiwan',
        flag: '🇹🇼',
        continent: 'asia',
        page: 'Automotive_industry_in_Taiwan',
        brands: [
            {
                name: 'Luxgen',
                models: [
                    {
                        name: 'n7',
                        years: '2023 to today',
                        page: 'Luxgen_n7',
                        generations: []
                    },
                    {
                        name: 'U6',
                        years: '2013 to 2026',
                        page: 'Luxgen_U6',
                        generations: []
                    },
                    {
                        name: 'M7',
                        years: '2009 to 2021',
                        page: 'Luxgen_M7',
                        generations: []
                    }
                ]
            },
            {
                name: 'Yulon',
                models: [
                    {
                        name: 'Feeling',
                        years: '1986 to 1995',
                        page: 'Yue_Loong_Feeling',
                        generations: []
                    }
                ]
            },
            {
                name: 'Foxtron',
                models: [
                    {
                        name: 'Bria',
                        years: '2025 to today',
                        page: 'Foxtron_Bria',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Tajikistan',
        flag: '🇹🇯',
        continent: 'asia',
        page: 'Tajikistan',
        brands: []
    },
    {
        name: 'Thailand',
        flag: '🇹🇭',
        continent: 'asia',
        page: 'Automotive_industry_in_Thailand',
        brands: [
            {
                name: 'Thai Rung',
                models: [
                    {
                        name: 'Adventure Master',
                        years: '2002 to 2012',
                        page: 'Thai_Rung_Union_Car',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Turkey',
        flag: '🇹🇷',
        continent: 'asia',
        page: 'Automotive_industry_in_Turkey',
        brands: [
            {
                name: 'Tofaş',
                models: [
                    {
                        name: 'Şahin',
                        years: '1977 to 2010',
                        page: 'Tofaş_Şahin',
                        generations: []
                    }
                ]
            },
            {
                name: 'Anadol',
                models: [
                    {
                        name: 'A1',
                        years: '1966 to 1975',
                        page: 'Anadol',
                        generations: []
                    }
                ]
            },
            {
                name: 'Togg',
                models: [
                    {
                        name: 'T10X',
                        years: '2022 to today',
                        page: 'Togg_T10X',
                        generations: []
                    },
                    {
                        name: 'T10F',
                        years: '2025 to today',
                        page: 'Togg_T10F',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Turkmenistan',
        flag: '🇹🇲',
        continent: 'asia',
        page: 'Turkmenistan',
        brands: []
    },
    {
        name: 'United Arab Emirates',
        flag: '🇦🇪',
        continent: 'asia',
        page: 'United_Arab_Emirates',
        brands: []
    },
    {
        name: 'Uzbekistan',
        flag: '🇺🇿',
        continent: 'asia',
        page: 'Automotive_industry_in_Uzbekistan',
        brands: [
            {
                name: 'Ravon',
                models: [
                    {
                        name: 'Nexia R3',
                        years: '2015 to 2020',
                        page: 'UzAuto_Motors',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Vietnam',
        flag: '🇻🇳',
        continent: 'asia',
        page: 'Automotive_industry_in_Vietnam',
        brands: [
            {
                name: 'VinFast',
                models: [
                    {
                        name: 'VF 8',
                        years: '2022 to today',
                        page: 'VinFast_VF_8',
                        generations: []
                    },
                    {
                        name: 'VF 3',
                        years: '2024 to today',
                        page: 'VinFast_VF_3',
                        generations: []
                    },
                    {
                        name: 'LUX A2.0',
                        years: '2019 to 2022',
                        page: 'VinFast_LUX_A2.0',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Yemen',
        flag: '🇾🇪',
        continent: 'asia',
        page: 'Yemen',
        brands: []
    }
];
