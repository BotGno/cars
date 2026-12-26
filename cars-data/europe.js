// The countries of Europe and their cars, in alphabetical order.
// "page" is the last part of a Wikipedia address. To add a car, copy a model from Germany in europe.js.
// The rules for what goes in are in docs/specs/all-countries.md.
const europe = [
    {
        name: 'Albania',
        flag: '🇦🇱',
        continent: 'europe',
        page: 'Albania',
        brands: []
    },
    {
        name: 'Andorra',
        flag: '🇦🇩',
        continent: 'europe',
        page: 'Andorra',
        brands: []
    },
    {
        name: 'Austria',
        flag: '🇦🇹',
        continent: 'europe',
        page: 'Austria',
        brands: [
            {
                name: 'Steyr',
                models: [
                    {
                        name: '50',
                        years: '1936 to 1940',
                        page: 'Steyr_50',
                        generations: []
                    },
                    {
                        name: '100',
                        years: '1934 to 1936',
                        page: 'Steyr_100',
                        generations: []
                    },
                    {
                        name: 'Type XXX',
                        years: '1930 to 1936',
                        page: 'Steyr_Type_XXX',
                        generations: []
                    }
                ]
            },
            {
                name: 'Puch',
                models: [
                    {
                        name: '500',
                        years: '1957 to 1975',
                        page: 'Puch_500',
                        generations: []
                    }
                ]
            },
            {
                name: 'KTM',
                models: [
                    {
                        name: 'X-Bow',
                        years: '2008 to today',
                        page: 'KTM_X-Bow',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Belarus',
        flag: '🇧🇾',
        continent: 'europe',
        page: 'Automotive_industry_in_Belarus',
        brands: []
    },
    {
        name: 'Belgium',
        flag: '🇧🇪',
        continent: 'europe',
        page: 'Belgium',
        brands: [
            {
                name: 'Minerva',
                models: [
                    {
                        name: 'AC',
                        years: '1924 to 1927',
                        page: 'Minerva_(automobile)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Impéria',
                models: [
                    {
                        name: 'TA-8',
                        years: '1947 to 1949',
                        page: 'Impéria_Automobiles',
                        generations: []
                    }
                ]
            },
            {
                name: 'FN',
                models: [
                    {
                        name: '10CV',
                        years: '1927 to 1930',
                        page: 'FN_(automobile)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Gillet',
                models: [
                    {
                        name: 'Vertigo',
                        years: '1991 to today',
                        page: 'Gillet',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Bosnia and Herzegovina',
        flag: '🇧🇦',
        continent: 'europe',
        page: 'Bosnia_and_Herzegovina',
        brands: []
    },
    {
        name: 'Bulgaria',
        flag: '🇧🇬',
        continent: 'europe',
        page: 'Automotive_industry_in_Bulgaria',
        brands: [
            {
                name: 'SIN Cars',
                models: [
                    {
                        name: 'R1',
                        years: '2015 to today',
                        page: 'SIN_R1',
                        generations: []
                    }
                ]
            },
            {
                name: 'Bulgarrenault',
                models: [
                    {
                        name: '8',
                        years: '1966 to 1972',
                        page: 'Bulgarrenault',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Croatia',
        flag: '🇭🇷',
        continent: 'europe',
        page: 'Automotive_industry_in_Croatia',
        brands: [
            {
                name: 'Rimac',
                models: [
                    {
                        name: 'Nevera',
                        years: '2022 to 2026',
                        page: 'Rimac_Nevera',
                        generations: []
                    },
                    {
                        name: 'Concept One',
                        years: '2013 to 2014',
                        page: 'Rimac_Concept_One',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Czech Republic',
        flag: '🇨🇿',
        continent: 'europe',
        page: 'Automotive_industry_in_the_Czech_Republic',
        brands: [
            {
                name: 'Škoda',
                models: [
                    {
                        name: 'Octavia',
                        years: '1996 to today',
                        page: 'Škoda_Octavia',
                        generations: []
                    },
                    {
                        name: 'Fabia',
                        years: '1999 to today',
                        page: 'Škoda_Fabia',
                        generations: []
                    },
                    {
                        name: 'Favorit',
                        years: '1987 to 1995',
                        page: 'Škoda_Favorit',
                        generations: []
                    }
                ]
            },
            {
                name: 'Tatra',
                models: [
                    {
                        name: '87',
                        years: '1936 to 1950',
                        page: 'Tatra_87',
                        generations: []
                    },
                    {
                        name: '603',
                        years: '1956 to 1975',
                        page: 'Tatra_603',
                        generations: []
                    },
                    {
                        name: '613',
                        years: '1974 to 1996',
                        page: 'Tatra_613',
                        generations: []
                    }
                ]
            },
            {
                name: 'Praga',
                models: [
                    {
                        name: 'Alfa',
                        years: '1913 to 1942',
                        page: 'Praga_Alfa',
                        generations: []
                    },
                    {
                        name: 'Lady',
                        years: '1935 to 1947',
                        page: 'Praga_Lady',
                        generations: []
                    },
                    {
                        name: 'Bohema',
                        years: '2023 to today',
                        page: 'Praga_Bohema',
                        generations: []
                    }
                ]
            },
            {
                name: 'Aero',
                models: [
                    {
                        name: 'Minor',
                        years: '1946 to 1952',
                        page: 'Aero_Minor',
                        generations: []
                    }
                ]
            },
            {
                name: 'Velorex',
                models: [
                    {
                        name: 'Model 16',
                        years: '1963 to 1971',
                        page: 'Velorex',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Denmark',
        flag: '🇩🇰',
        continent: 'europe',
        page: 'Denmark',
        brands: [
            {
                name: 'Zenvo',
                models: [
                    {
                        name: 'ST1',
                        years: '2009 to 2016',
                        page: 'Zenvo_ST1',
                        generations: []
                    },
                    {
                        name: 'TS1 GT',
                        years: '2016 to 2019',
                        page: 'Zenvo_TS1_GT',
                        generations: []
                    }
                ]
            },
            {
                name: 'CityEl',
                models: [
                    {
                        name: 'Mini-El',
                        years: '1987 to 2018',
                        page: 'CityEl',
                        generations: []
                    }
                ]
            },
            {
                name: 'Kewet',
                models: [
                    {
                        name: 'El-Jet',
                        years: '1991 to 1995',
                        page: 'Kewet',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Estonia',
        flag: '🇪🇪',
        continent: 'europe',
        page: 'Estonia',
        brands: []
    },
    {
        name: 'Finland',
        flag: '🇫🇮',
        continent: 'europe',
        page: 'Finland',
        brands: []
    },
    {
        name: 'France',
        flag: '🇫🇷',
        continent: 'europe',
        page: 'Automotive_industry_in_France',
        brands: [
            {
                name: 'Renault',
                models: [
                    {
                        name: '4',
                        years: '1961 to 1994',
                        page: 'Renault_4',
                        generations: []
                    },
                    {
                        name: '5',
                        years: '1972 to 1996',
                        page: 'Renault_5',
                        generations: [
                            { name: 'Super 5', years: '1984 to 1996', page: 'Renault_Super_5' }
                        ]
                    },
                    {
                        name: 'Clio',
                        years: '1990 to today',
                        page: 'Renault_Clio',
                        generations: []
                    }
                ]
            },
            {
                name: 'Peugeot',
                models: [
                    {
                        name: '205',
                        years: '1983 to 1999',
                        page: 'Peugeot_205',
                        generations: []
                    },
                    {
                        name: '504',
                        years: '1968 to 2006',
                        page: 'Peugeot_504',
                        generations: []
                    },
                    {
                        name: '208',
                        years: '2012 to today',
                        page: 'Peugeot_208',
                        generations: []
                    }
                ]
            },
            {
                name: 'Citroën',
                models: [
                    {
                        name: '2CV',
                        years: '1948 to 1990',
                        page: 'Citroën_2CV',
                        generations: []
                    },
                    {
                        name: 'DS',
                        years: '1955 to 1975',
                        page: 'Citroën_DS',
                        generations: []
                    },
                    {
                        name: 'Traction Avant',
                        years: '1934 to 1957',
                        page: 'Citroën_Traction_Avant',
                        generations: []
                    }
                ]
            },
            {
                name: 'Bugatti',
                models: [
                    {
                        name: 'Veyron',
                        years: '2005 to 2015',
                        page: 'Bugatti_Veyron',
                        generations: []
                    },
                    {
                        name: 'Chiron',
                        years: '2016 to 2024',
                        page: 'Bugatti_Chiron',
                        generations: []
                    },
                    {
                        name: 'Type 57',
                        years: '1934 to 1940',
                        page: 'Bugatti_Type_57',
                        generations: []
                    }
                ]
            },
            {
                name: 'Alpine',
                models: [
                    {
                        name: 'A110',
                        years: '1963 to 1977',
                        page: 'Alpine_A110',
                        generations: []
                    },
                    {
                        name: 'A110 (2017)',
                        years: '2017 to 2026',
                        page: 'Alpine_A110_(2017)',
                        generations: []
                    },
                    {
                        name: 'A310',
                        years: '1971 to 1984',
                        page: 'Alpine_A310',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Germany',
        flag: '🇩🇪',
        continent: 'europe',
        page: 'Automotive_industry_in_Germany',
        brands: [
            {
                name: 'BMW',
                models: [
                    {
                        name: '3 Series',
                        years: '1975 to today',
                        page: 'BMW_3_Series',
                        generations: [
                            { name: 'E21', years: '1975 to 1983', page: 'BMW_3_Series_(E21)' },
                            { name: 'E30', years: '1982 to 1994', page: 'BMW_3_Series_(E30)' },
                            { name: 'E36', years: '1990 to 2000', page: 'BMW_3_Series_(E36)' },
                            { name: 'E46', years: '1997 to 2006', page: 'BMW_3_Series_(E46)' },
                            { name: 'E90', years: '2004 to 2013', page: 'BMW_3_Series_(E90)' },
                            { name: 'F30', years: '2011 to 2018', page: 'BMW_3_Series_(F30)' },
                            { name: 'G20', years: '2018 to 2026', page: 'BMW_3_Series_(G20)' }
                        ]
                    },
                    {
                        name: '5 Series',
                        years: '1972 to today',
                        page: 'BMW_5_Series',
                        generations: [
                            { name: 'E12', years: '1972 to 1981', page: 'BMW_5_Series_(E12)' },
                            { name: 'E28', years: '1981 to 1987', page: 'BMW_5_Series_(E28)' },
                            { name: 'E34', years: '1987 to 1996', page: 'BMW_5_Series_(E34)' },
                            { name: 'E39', years: '1995 to 2004', page: 'BMW_5_Series_(E39)' },
                            { name: 'E60', years: '2003 to 2010', page: 'BMW_5_Series_(E60)' },
                            { name: 'F10', years: '2009 to 2016', page: 'BMW_5_Series_(F10)' },
                            { name: 'G30', years: '2016 to 2023', page: 'BMW_5_Series_(G30)' },
                            { name: 'G60', years: '2023 to today', page: 'BMW_5_Series_(G60)' }
                        ]
                    },
                    {
                        name: 'X5',
                        years: '1999 to today',
                        page: 'BMW_X5',
                        generations: [
                            { name: 'E53', years: '1999 to 2006', page: 'BMW_X5_(E53)' },
                            { name: 'E70', years: '2006 to 2013', page: 'BMW_X5_(E70)' },
                            { name: 'F15', years: '2013 to 2018', page: 'BMW_X5_(F15)' },
                            { name: 'G05', years: '2018 to 2026', page: 'BMW_X5_(G05)' },
                            { name: 'G65', years: '2026 to today', page: 'BMW_X5_(G65)' }
                        ]
                    }
                ]
            },
            {
                name: 'Volkswagen',
                models: [
                    {
                        name: 'Golf',
                        years: '1974 to today',
                        page: 'Volkswagen_Golf',
                        generations: [
                            { name: 'Mk1', years: '1974 to 1983', page: 'Volkswagen_Golf_Mk1' },
                            { name: 'Mk2', years: '1983 to 1992', page: 'Volkswagen_Golf_Mk2' },
                            { name: 'Mk3', years: '1991 to 1998', page: 'Volkswagen_Golf_Mk3' },
                            { name: 'Mk4', years: '1997 to 2006', page: 'Volkswagen_Golf_Mk4' },
                            { name: 'Mk5', years: '2003 to 2009', page: 'Volkswagen_Golf_Mk5' },
                            { name: 'Mk6', years: '2008 to 2013', page: 'Volkswagen_Golf_Mk6' },
                            { name: 'Mk7', years: '2012 to 2020', page: 'Volkswagen_Golf_Mk7' },
                            { name: 'Mk8', years: '2019 to today', page: 'Volkswagen_Golf_Mk8' }
                        ]
                    },
                    {
                        name: 'Beetle',
                        years: '1938 to 2003',
                        page: 'Volkswagen_Beetle',
                        generations: []
                    },
                    {
                        name: 'Passat',
                        years: '1973 to today',
                        page: 'Volkswagen_Passat',
                        generations: [
                            { name: 'B1', years: '1973 to 1988', page: 'Volkswagen_Passat_(B1)' },
                            { name: 'B2', years: '1981 to 2013', page: 'Volkswagen_Passat_(B2)' },
                            { name: 'B3', years: '1988 to 1993', page: 'Volkswagen_Passat_(B3)' },
                            { name: 'B4', years: '1993 to 1997', page: 'Volkswagen_Passat_(B4)' },
                            { name: 'B5', years: '1996 to 2005', page: 'Volkswagen_Passat_(B5)' },
                            { name: 'B6', years: '2005 to 2010', page: 'Volkswagen_Passat_(B6)' },
                            { name: 'NMS', years: '2011 to today', page: 'Volkswagen_Passat_(North_America_and_China)' },
                            { name: 'B8', years: '2014 to 2024', page: 'Volkswagen_Passat_(B8)' },
                            { name: 'B9', years: '2023 to today', page: 'Volkswagen_Passat_(B9)' }
                        ]
                    }
                ]
            },
            {
                name: 'Porsche',
                models: [
                    {
                        name: '911',
                        years: '1964 to today',
                        page: 'Porsche_911',
                        generations: [
                            { name: 'Classic', years: '1964 to 1989', page: 'Porsche_911_(classic)' },
                            { name: '930 Turbo', years: '1975 to 1989', page: 'Porsche_911_(930)' },
                            { name: '964', years: '1989 to 1993', page: 'Porsche_911_(964)' },
                            { name: '993', years: '1994 to 1998', page: 'Porsche_911_(993)' },
                            { name: '996', years: '1997 to 2004', page: 'Porsche_911_(996)' },
                            { name: '997', years: '2004 to 2013', page: 'Porsche_911_(997)' },
                            { name: '991', years: '2011 to 2019', page: 'Porsche_911_(991)' },
                            { name: '992', years: '2019 to today', page: 'Porsche_911_(992)' }
                        ]
                    },
                    {
                        name: 'Boxster and Cayman',
                        years: '1996 to 2025',
                        page: 'Porsche_Boxster_and_Cayman',
                        generations: [
                            { name: '986', years: '1996 to 2004', page: 'Porsche_Boxster_(986)' },
                            { name: '987', years: '2004 to 2012', page: 'Porsche_Boxster_and_Cayman_(987)' },
                            { name: '981', years: '2012 to 2016', page: 'Porsche_Boxster_and_Cayman_(981)' },
                            { name: '982', years: '2016 to 2025', page: 'Porsche_718_Boxster_and_Cayman_(982)' }
                        ]
                    },
                    {
                        name: 'Cayenne',
                        years: '2002 to today',
                        page: 'Porsche_Cayenne',
                        generations: []
                    }
                ]
            },
            {
                name: 'Mercedes-Benz',
                models: [
                    {
                        name: 'S-Class',
                        years: '1954 to today',
                        page: 'Mercedes-Benz_S-Class',
                        generations: [
                            { name: 'W180', years: '1954 to 1959', page: 'Mercedes-Benz_W180' },
                            { name: 'W111', years: '1959 to 1971', page: 'Mercedes-Benz_W111' },
                            { name: 'W112', years: '1961 to 1967', page: 'Mercedes-Benz_W112' },
                            { name: 'W108/W109', years: '1965 to 1972', page: 'Mercedes-Benz_W108/W109' },
                            { name: 'W116', years: '1972 to 1980', page: 'Mercedes-Benz_W116' },
                            { name: 'W126', years: '1979 to 1993', page: 'Mercedes-Benz_W126' },
                            { name: 'W140', years: '1991 to 1998', page: 'Mercedes-Benz_W140' },
                            { name: 'W220', years: '1998 to 2005', page: 'Mercedes-Benz_S-Class_(W220)' },
                            { name: 'W221', years: '2005 to 2013', page: 'Mercedes-Benz_S-Class_(W221)' },
                            { name: 'W222', years: '2013 to 2020', page: 'Mercedes-Benz_S-Class_(W222)' },
                            { name: 'W223', years: '2020 to today', page: 'Mercedes-Benz_S-Class_(W223)' }
                        ]
                    },
                    {
                        name: 'E-Class',
                        years: '1953 to today',
                        page: 'Mercedes-Benz_E-Class',
                        generations: [
                            { name: 'W120/W121', years: '1953 to 1962', page: 'Mercedes-Benz_W120/W121' },
                            { name: 'W110', years: '1961 to 1968', page: 'Mercedes-Benz_W110' },
                            { name: 'W114/W115', years: '1968 to 1976', page: 'Mercedes-Benz_W114/W115' },
                            { name: 'W123', years: '1975 to 1986', page: 'Mercedes-Benz_W123' },
                            { name: 'W124', years: '1985 to 1997', page: 'Mercedes-Benz_W124' },
                            { name: 'W210', years: '1994 to 2003', page: 'Mercedes-Benz_E-Class_(W210)' },
                            { name: 'W211', years: '2002 to 2009', page: 'Mercedes-Benz_E-Class_(W211)' },
                            { name: 'W212', years: '2008 to 2016', page: 'Mercedes-Benz_E-Class_(W212)' },
                            { name: 'W213', years: '2016 to 2023', page: 'Mercedes-Benz_E-Class_(W213)' },
                            { name: 'W214', years: '2023 to today', page: 'Mercedes-Benz_E-Class_(W214)' }
                        ]
                    },
                    {
                        name: 'C-Class',
                        years: '1992 to today',
                        page: 'Mercedes-Benz_C-Class',
                        generations: [
                            { name: 'W202', years: '1992 to 2001', page: 'Mercedes-Benz_C-Class_(W202)' },
                            { name: 'W203', years: '1999 to 2010', page: 'Mercedes-Benz_C-Class_(W203)' },
                            { name: 'W204', years: '2007 to 2015', page: 'Mercedes-Benz_C-Class_(W204)' },
                            { name: 'W205', years: '2014 to 2023', page: 'Mercedes-Benz_C-Class_(W205)' },
                            { name: 'W206', years: '2021 to today', page: 'Mercedes-Benz_C-Class_(W206)' }
                        ]
                    }
                ]
            },
            {
                name: 'Audi',
                models: [
                    {
                        name: 'A4',
                        years: '1994 to 2025',
                        page: 'Audi_A4',
                        generations: []
                    },
                    {
                        name: 'A3',
                        years: '1996 to today',
                        page: 'Audi_A3',
                        generations: []
                    },
                    {
                        name: 'Quattro',
                        years: '1980 to 1991',
                        page: 'Audi_Quattro',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Greece',
        flag: '🇬🇷',
        continent: 'europe',
        page: 'Greece',
        brands: [
            {
                name: 'Namco',
                models: [
                    {
                        name: 'Pony',
                        years: '1974 to 1983',
                        page: 'Namco_(automobiles)',
                        generations: []
                    },
                    {
                        name: 'Pony Super',
                        years: '1985 to 1992',
                        page: 'Namco_Pony_Super',
                        generations: []
                    }
                ]
            },
            {
                name: 'Attica',
                models: [
                    {
                        name: '200',
                        years: '1962 to 1971',
                        page: 'Attica_(automobiles)',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Hungary',
        flag: '🇭🇺',
        continent: 'europe',
        page: 'Automotive_industry_in_Hungary',
        brands: [
            {
                name: 'Rába',
                models: [
                    {
                        name: 'Grand',
                        years: '1912 to 1914',
                        page: 'Rába_(automobile)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Puli',
                models: [
                    {
                        name: 'Pinguin',
                        years: '1986 to 1998',
                        page: 'Puli_(car)',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Iceland',
        flag: '🇮🇸',
        continent: 'europe',
        page: 'Iceland',
        brands: []
    },
    {
        name: 'Ireland',
        flag: '🇮🇪',
        continent: 'europe',
        page: 'Automotive_industry_in_Ireland',
        brands: [
            {
                name: 'TMC',
                models: [
                    {
                        name: 'Costin',
                        years: '1983 to 1987',
                        page: 'TMC_Costin',
                        generations: []
                    }
                ]
            },
            {
                name: 'Shamrock',
                models: [
                    {
                        name: 'Shamrock',
                        years: '1959',
                        page: 'Shamrock_(car)',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Italy',
        flag: '🇮🇹',
        continent: 'europe',
        page: 'Automotive_industry_in_Italy',
        brands: [
            {
                name: 'Fiat',
                models: [
                    {
                        name: '500',
                        years: '1957 to 1975',
                        page: 'Fiat_500',
                        generations: []
                    },
                    {
                        name: 'Panda',
                        years: '1980 to today',
                        page: 'Fiat_Panda',
                        generations: []
                    },
                    {
                        name: '500 (2007)',
                        years: '2007 to 2025',
                        page: 'Fiat_500_(2007)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Ferrari',
                models: [
                    {
                        name: 'F40',
                        years: '1987 to 1996',
                        page: 'Ferrari_F40',
                        generations: []
                    },
                    {
                        name: 'Testarossa',
                        years: '1984 to 1996',
                        page: 'Ferrari_Testarossa',
                        generations: []
                    },
                    {
                        name: 'Enzo',
                        years: '2002 to 2004',
                        page: 'Ferrari_Enzo',
                        generations: []
                    }
                ]
            },
            {
                name: 'Lamborghini',
                models: [
                    {
                        name: 'Countach',
                        years: '1974 to 1990',
                        page: 'Lamborghini_Countach',
                        generations: []
                    },
                    {
                        name: 'Miura',
                        years: '1966 to 1973',
                        page: 'Lamborghini_Miura',
                        generations: []
                    },
                    {
                        name: 'Aventador',
                        years: '2011 to 2022',
                        page: 'Lamborghini_Aventador',
                        generations: []
                    }
                ]
            },
            {
                name: 'Alfa Romeo',
                models: [
                    {
                        name: 'Giulia',
                        years: '1962 to 1978',
                        page: 'Alfa_Romeo_Giulia',
                        generations: []
                    },
                    {
                        name: 'Spider',
                        years: '1966 to 1993',
                        page: 'Alfa_Romeo_Spider',
                        generations: []
                    },
                    {
                        name: '156',
                        years: '1996 to 2007',
                        page: 'Alfa_Romeo_156',
                        generations: []
                    }
                ]
            },
            {
                name: 'Maserati',
                models: [
                    {
                        name: 'Quattroporte',
                        years: '1963 to 2023',
                        page: 'Maserati_Quattroporte',
                        generations: []
                    },
                    {
                        name: 'GranTurismo',
                        years: '2007 to today',
                        page: 'Maserati_GranTurismo',
                        generations: []
                    },
                    {
                        name: 'MC20',
                        years: '2020 to today',
                        page: 'Maserati_MC20',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Kosovo',
        flag: '🇽🇰',
        continent: 'europe',
        page: 'Kosovo',
        brands: []
    },
    {
        name: 'Latvia',
        flag: '🇱🇻',
        continent: 'europe',
        page: 'Latvia',
        brands: [
            {
                name: 'Russo-Balt',
                models: [
                    {
                        name: 'C24/30',
                        years: '1909',
                        page: 'Russo-Balt',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Liechtenstein',
        flag: '🇱🇮',
        continent: 'europe',
        page: 'Liechtenstein',
        brands: []
    },
    {
        name: 'Lithuania',
        flag: '🇱🇹',
        continent: 'europe',
        page: 'Lithuania',
        brands: []
    },
    {
        name: 'Luxembourg',
        flag: '🇱🇺',
        continent: 'europe',
        page: 'Luxembourg',
        brands: []
    },
    {
        name: 'Malta',
        flag: '🇲🇹',
        continent: 'europe',
        page: 'Malta',
        brands: []
    },
    {
        name: 'Moldova',
        flag: '🇲🇩',
        continent: 'europe',
        page: 'Moldova',
        brands: []
    },
    {
        name: 'Monaco',
        flag: '🇲🇨',
        continent: 'europe',
        page: 'Monaco',
        brands: []
    },
    {
        name: 'Montenegro',
        flag: '🇲🇪',
        continent: 'europe',
        page: 'Montenegro',
        brands: []
    },
    {
        name: 'Netherlands',
        flag: '🇳🇱',
        continent: 'europe',
        page: 'Netherlands',
        brands: [
            {
                name: 'DAF',
                models: [
                    {
                        name: 'Daffodil',
                        years: '1961 to 1967',
                        page: 'DAF_Daffodil',
                        generations: []
                    },
                    {
                        name: '44',
                        years: '1966 to 1974',
                        page: 'DAF_44',
                        generations: []
                    },
                    {
                        name: '66',
                        years: '1972 to 1975',
                        page: 'DAF_66',
                        generations: []
                    }
                ]
            },
            {
                name: 'Spyker',
                models: [
                    {
                        name: 'C8',
                        years: '2000 to today',
                        page: 'Spyker_C8',
                        generations: []
                    }
                ]
            },
            {
                name: 'Donkervoort',
                models: [
                    {
                        name: 'D8',
                        years: '1993 to 2022',
                        page: 'Donkervoort_D8',
                        generations: []
                    },
                    {
                        name: 'S8',
                        years: '1984 to 1994',
                        page: 'Donkervoort_S8',
                        generations: []
                    },
                    {
                        name: 'F22',
                        years: '2022 to 2025',
                        page: 'Donkervoort_F22',
                        generations: []
                    }
                ]
            },
            {
                name: 'Lightyear',
                models: [
                    {
                        name: '0',
                        years: '2022 to 2023',
                        page: 'Lightyear_0',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'North Macedonia',
        flag: '🇲🇰',
        continent: 'europe',
        page: 'North_Macedonia',
        brands: []
    },
    {
        name: 'Norway',
        flag: '🇳🇴',
        continent: 'europe',
        page: 'Norway',
        brands: [
            {
                name: 'Think',
                models: [
                    {
                        name: 'City',
                        years: '2000 to 2012',
                        page: 'Think_City',
                        generations: []
                    }
                ]
            },
            {
                name: 'Elbil Norge',
                models: [
                    {
                        name: 'Buddy',
                        years: '2005 to 2013',
                        page: 'Buddy_(electric_car)',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Poland',
        flag: '🇵🇱',
        continent: 'europe',
        page: 'Automotive_industry_in_Poland',
        brands: [
            {
                name: 'FSO',
                models: [
                    {
                        name: 'Polonez',
                        years: '1978 to 2003',
                        page: 'FSO_Polonez',
                        generations: []
                    },
                    {
                        name: 'Syrena',
                        years: '1957 to 1983',
                        page: 'FSO_Syrena',
                        generations: []
                    },
                    {
                        name: 'Warszawa',
                        years: '1951 to 1973',
                        page: 'FSO_Warszawa',
                        generations: []
                    }
                ]
            },
            {
                name: 'Polski Fiat',
                models: [
                    {
                        name: '126p',
                        years: '1973 to 2000',
                        page: 'Fiat_126',
                        generations: []
                    },
                    {
                        name: '125p',
                        years: '1967 to 1991',
                        page: 'Polski_Fiat_125p',
                        generations: []
                    }
                ]
            },
            {
                name: 'Tarpan',
                models: [
                    {
                        name: 'Tarpan',
                        years: '1973 to 1995',
                        page: 'FSR_Tarpan',
                        generations: []
                    },
                    {
                        name: 'Honker',
                        years: '1988 to 2016',
                        page: 'Tarpan_Honker',
                        generations: []
                    }
                ]
            },
            {
                name: 'Mikrus',
                models: [
                    {
                        name: 'MR-300',
                        years: '1957 to 1960',
                        page: 'Mikrus_MR-300',
                        generations: []
                    }
                ]
            },
            {
                name: 'CWS',
                models: [
                    {
                        name: 'T-1',
                        years: '1927 to 1932',
                        page: 'CWS_T-1',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Portugal',
        flag: '🇵🇹',
        continent: 'europe',
        page: 'Portugal',
        brands: [
            {
                name: 'UMM',
                models: [
                    {
                        name: 'Alter II',
                        years: '1986 to 1994',
                        page: 'UMM_Alter_II',
                        generations: []
                    },
                    {
                        name: '4x4',
                        years: '1979 to 1984',
                        page: 'UMM_4x4',
                        generations: []
                    },
                    {
                        name: 'Alter 2000',
                        years: '2000 to 2004',
                        page: 'UMM_Alter_2000',
                        generations: []
                    }
                ]
            },
            {
                name: 'Portaro',
                models: [
                    {
                        name: '200 Series',
                        years: '1975 to 1995',
                        page: 'Portaro',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Romania',
        flag: '🇷🇴',
        continent: 'europe',
        page: 'Automotive_industry_in_Romania',
        brands: [
            {
                name: 'Dacia',
                models: [
                    {
                        name: 'Duster',
                        years: '2010 to today',
                        page: 'Dacia_Duster',
                        generations: []
                    },
                    {
                        name: 'Sandero',
                        years: '2008 to today',
                        page: 'Dacia_Sandero',
                        generations: []
                    },
                    {
                        name: '1300',
                        years: '1969 to 1984',
                        page: 'Dacia_1300',
                        generations: []
                    }
                ]
            },
            {
                name: 'ARO',
                models: [
                    {
                        name: '24 Series',
                        years: '1969 to 2006',
                        page: 'ARO_24_Series',
                        generations: []
                    },
                    {
                        name: '10',
                        years: '1980 to 2006',
                        page: 'ARO_10',
                        generations: []
                    },
                    {
                        name: 'M461',
                        years: '1957 to 1975',
                        page: 'ARO_M461',
                        generations: []
                    }
                ]
            },
            {
                name: 'Oltcit',
                models: [
                    {
                        name: 'Club',
                        years: '1981 to 1996',
                        page: 'Oltcit_Club',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Russia',
        flag: '🇷🇺',
        continent: 'europe',
        page: 'Automotive_industry_in_Russia',
        brands: [
            {
                name: 'Lada',
                models: [
                    {
                        name: 'Niva',
                        years: '1977 to today',
                        page: 'Lada_Niva',
                        generations: []
                    },
                    {
                        name: '2101',
                        years: '1970 to 1988',
                        page: 'VAZ-2101',
                        generations: []
                    },
                    {
                        name: 'Riva',
                        years: '1980 to 2015',
                        page: 'Lada_Riva',
                        generations: []
                    }
                ]
            },
            {
                name: 'GAZ',
                models: [
                    {
                        name: 'Volga',
                        years: '1956 to 2010',
                        page: 'GAZ_Volga',
                        generations: [
                            { name: 'GAZ-21', years: '1956 to 1970', page: 'GAZ-21' },
                            { name: 'GAZ-24', years: '1970 to 1992', page: 'GAZ-24' },
                            { name: 'GAZ-3102', years: '1982 to 2009', page: 'GAZ-3102' },
                            { name: 'GAZ-31029', years: '1992 to 1997', page: 'GAZ-31029' },
                            { name: 'GAZ-3105', years: '1992 to 1996', page: 'GAZ-3105' },
                            { name: 'GAZ-3110', years: '1996 to 2010', page: 'GAZ-3110' },
                            { name: 'GAZ-3111', years: '1998 to 2004', page: 'GAZ-3111' },
                            { name: 'GAZ-31105', years: '2004 to 2009', page: 'GAZ-31105' },
                            { name: 'Siber', years: '2008 to 2010', page: 'Volga_Siber' }
                        ]
                    },
                    {
                        name: 'Pobeda',
                        years: '1946 to 1958',
                        page: 'GAZ-M20_Pobeda',
                        generations: []
                    },
                    {
                        name: '13 Chaika',
                        years: '1959 to 1981',
                        page: 'GAZ-13',
                        generations: []
                    }
                ]
            },
            {
                name: 'Moskvitch',
                models: [
                    {
                        name: '412',
                        years: '1967 to 1997',
                        page: 'Moskvitch_412',
                        generations: []
                    },
                    {
                        name: '400',
                        years: '1947 to 1956',
                        page: 'Moskvitch_400-420',
                        generations: []
                    },
                    {
                        name: '2141 Aleko',
                        years: '1986 to 2002',
                        page: 'Aleko',
                        generations: []
                    }
                ]
            },
            {
                name: 'UAZ',
                models: [
                    {
                        name: '469',
                        years: '1971 to today',
                        page: 'UAZ-469',
                        generations: []
                    },
                    {
                        name: 'Patriot',
                        years: '2005 to today',
                        page: 'UAZ_Patriot',
                        generations: []
                    }
                ]
            },
            {
                name: 'ZIL',
                models: [
                    {
                        name: '111',
                        years: '1958 to 1967',
                        page: 'ZIL-111',
                        generations: []
                    },
                    {
                        name: '114',
                        years: '1967 to 1978',
                        page: 'ZIL-114',
                        generations: []
                    },
                    {
                        name: '4104',
                        years: '1978 to 1985',
                        page: 'ZIL-4104',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'San Marino',
        flag: '🇸🇲',
        continent: 'europe',
        page: 'San_Marino',
        brands: []
    },
    {
        name: 'Serbia',
        flag: '🇷🇸',
        continent: 'europe',
        page: 'Automotive_industry_in_Serbia',
        brands: [
            {
                name: 'Yugo',
                models: [
                    {
                        name: 'Koral',
                        years: '1980 to 2008',
                        page: 'Yugo',
                        generations: []
                    },
                    {
                        name: 'Florida',
                        years: '1987 to 2008',
                        page: 'Yugo_Florida',
                        generations: []
                    }
                ]
            },
            {
                name: 'Zastava',
                models: [
                    {
                        name: '750',
                        years: '1955 to 1985',
                        page: 'Zastava_750',
                        generations: []
                    },
                    {
                        name: '101',
                        years: '1971 to 2008',
                        page: 'Zastava_Skala',
                        generations: []
                    },
                    {
                        name: '10',
                        years: '2006 to 2008',
                        page: 'Zastava_10',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Slovakia',
        flag: '🇸🇰',
        continent: 'europe',
        page: 'Automotive_industry_in_Slovakia',
        brands: [
            {
                name: 'K-1',
                models: [
                    {
                        name: 'Attack',
                        years: '2002 to today',
                        page: 'K-1_Attack',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Slovenia',
        flag: '🇸🇮',
        continent: 'europe',
        page: 'Slovenia',
        brands: [
            {
                name: 'Tushek',
                models: [
                    {
                        name: 'TS 500',
                        years: '2012',
                        page: 'Tushek',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Spain',
        flag: '🇪🇸',
        continent: 'europe',
        page: 'Automotive_industry_in_Spain',
        brands: [
            {
                name: 'SEAT',
                models: [
                    {
                        name: '600',
                        years: '1957 to 1973',
                        page: 'SEAT_600',
                        generations: []
                    },
                    {
                        name: 'Ibiza',
                        years: '1984 to today',
                        page: 'SEAT_Ibiza',
                        generations: []
                    },
                    {
                        name: 'León',
                        years: '1999 to today',
                        page: 'SEAT_León',
                        generations: []
                    }
                ]
            },
            {
                name: 'Cupra',
                models: [
                    {
                        name: 'Formentor',
                        years: '2020 to today',
                        page: 'Cupra_Formentor',
                        generations: []
                    },
                    {
                        name: 'Born',
                        years: '2021 to today',
                        page: 'Cupra_Born',
                        generations: []
                    },
                    {
                        name: 'Terramar',
                        years: '2024 to today',
                        page: 'Cupra_Terramar',
                        generations: []
                    }
                ]
            },
            {
                name: 'Hispano-Suiza',
                models: [
                    {
                        name: 'H6',
                        years: '1919 to 1933',
                        page: 'Hispano-Suiza_H6',
                        generations: []
                    },
                    {
                        name: 'J12',
                        years: '1931 to 1938',
                        page: 'Hispano-Suiza_J12',
                        generations: []
                    }
                ]
            },
            {
                name: 'Pegaso',
                models: [
                    {
                        name: 'Z-102',
                        years: '1951 to 1958',
                        page: 'Pegaso_Z-102',
                        generations: []
                    }
                ]
            },
            {
                name: 'Biscúter',
                models: [
                    {
                        name: '100',
                        years: '1953 to 1960',
                        page: 'Biscúter',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Sweden',
        flag: '🇸🇪',
        continent: 'europe',
        page: 'Automotive_industry_in_Sweden',
        brands: [
            {
                name: 'Volvo',
                models: [
                    {
                        name: '240',
                        years: '1974 to 1993',
                        page: 'Volvo_200_Series',
                        generations: []
                    },
                    {
                        name: 'Amazon',
                        years: '1956 to 1970',
                        page: 'Volvo_Amazon',
                        generations: []
                    },
                    {
                        name: 'XC90',
                        years: '2002 to today',
                        page: 'Volvo_XC90',
                        generations: []
                    }
                ]
            },
            {
                name: 'Saab',
                models: [
                    {
                        name: '900',
                        years: '1978 to 1997',
                        page: 'Saab_900',
                        generations: []
                    },
                    {
                        name: '96',
                        years: '1960 to 1980',
                        page: 'Saab_96',
                        generations: []
                    },
                    {
                        name: '9-3',
                        years: '1998 to 2014',
                        page: 'Saab_9-3',
                        generations: []
                    }
                ]
            },
            {
                name: 'Koenigsegg',
                models: [
                    {
                        name: 'Agera',
                        years: '2010 to 2018',
                        page: 'Koenigsegg_Agera',
                        generations: []
                    },
                    {
                        name: 'CCX',
                        years: '2006 to 2010',
                        page: 'Koenigsegg_CCX',
                        generations: []
                    },
                    {
                        name: 'Jesko',
                        years: '2020 to today',
                        page: 'Koenigsegg_Jesko',
                        generations: []
                    }
                ]
            },
            {
                name: 'Polestar',
                models: [
                    {
                        name: '2',
                        years: '2020 to 2026',
                        page: 'Polestar_2',
                        generations: []
                    },
                    {
                        name: '4',
                        years: '2023 to today',
                        page: 'Polestar_4',
                        generations: []
                    },
                    {
                        name: '3',
                        years: '2024 to today',
                        page: 'Polestar_3',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Switzerland',
        flag: '🇨🇭',
        continent: 'europe',
        page: 'Switzerland',
        brands: [
            {
                name: 'Monteverdi',
                models: [
                    {
                        name: 'High Speed',
                        years: '1967 to 1976',
                        page: 'Monteverdi_High_Speed',
                        generations: []
                    },
                    {
                        name: 'Safari',
                        years: '1976 to 1982',
                        page: 'Monteverdi_Safari',
                        generations: []
                    },
                    {
                        name: 'Sierra',
                        years: '1977 to 1980',
                        page: 'Monteverdi_Sierra',
                        generations: []
                    }
                ]
            },
            {
                name: 'Martini',
                models: [
                    {
                        name: 'Six',
                        years: '1927 to 1930',
                        page: 'Martini_(automobile_company)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Micro',
                models: [
                    {
                        name: 'Microlino',
                        years: '2022 to today',
                        page: 'Microlino',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Ukraine',
        flag: '🇺🇦',
        continent: 'europe',
        page: 'Automotive_industry_in_Ukraine',
        brands: [
            {
                name: 'ZAZ',
                models: [
                    {
                        name: 'Zaporozhets',
                        years: '1960 to 1994',
                        page: 'ZAZ_Zaporozhets',
                        generations: []
                    },
                    {
                        name: 'Tavria',
                        years: '1987 to 2011',
                        page: 'ZAZ_Tavria',
                        generations: []
                    }
                ]
            },
            {
                name: 'LuAZ',
                models: [
                    {
                        name: '969/1302',
                        years: '1966 to 2002',
                        page: 'LuAZ-1302',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'United Kingdom',
        flag: '🇬🇧',
        continent: 'europe',
        page: 'Automotive_industry_in_the_United_Kingdom',
        brands: [
            {
                name: 'Mini',
                models: [
                    {
                        name: 'Classic Mini',
                        years: '1959 to 2000',
                        page: 'Mini',
                        generations: [
                            { name: 'Mark I', years: '1959 to 1967', page: 'Mini_(Mark_I)' }
                        ]
                    },
                    {
                        name: 'Hatch',
                        years: '2001 to today',
                        page: 'Mini_Hatch',
                        generations: []
                    },
                    {
                        name: 'Countryman',
                        years: '2010 to today',
                        page: 'Mini_Countryman',
                        generations: []
                    }
                ]
            },
            {
                name: 'Land Rover',
                models: [
                    {
                        name: 'Range Rover',
                        years: '1969 to today',
                        page: 'Range_Rover',
                        generations: [
                            { name: 'Classic', years: '1970 to 1996', page: 'Range_Rover_Classic' },
                            { name: 'P38A', years: '1994 to 2001', page: 'Range_Rover_(P38A)' },
                            { name: 'L322', years: '2001 to 2012', page: 'Range_Rover_(L322)' },
                            { name: 'L405', years: '2012 to 2021', page: 'Range_Rover_(L405)' },
                            { name: 'L460', years: '2022 to today', page: 'Range_Rover_(L460)' }
                        ]
                    },
                    {
                        name: 'Defender',
                        years: '1983 to today',
                        page: 'Land_Rover_Defender',
                        generations: [
                            { name: 'L663', years: '2019 to today', page: 'Land_Rover_Defender_(L663)' }
                        ]
                    },
                    {
                        name: 'Discovery',
                        years: '1989 to today',
                        page: 'Land_Rover_Discovery',
                        generations: []
                    }
                ]
            },
            {
                name: 'Jaguar',
                models: [
                    {
                        name: 'E-Type',
                        years: '1961 to 1974',
                        page: 'Jaguar_E-Type',
                        generations: []
                    },
                    {
                        name: 'XJ',
                        years: '1968 to 2019',
                        page: 'Jaguar_XJ',
                        generations: [
                            { name: 'XJ40', years: '1986 to 1994', page: 'Jaguar_XJ_(XJ40)' },
                            { name: 'X300', years: '1994 to 1997', page: 'Jaguar_XJ_(X300)' },
                            { name: 'X308', years: '1997 to 2002', page: 'Jaguar_XJ_(X308)' },
                            { name: 'X350', years: '2002 to 2009', page: 'Jaguar_XJ_(X350)' },
                            { name: 'X351', years: '2009 to 2019', page: 'Jaguar_XJ_(X351)' }
                        ]
                    },
                    {
                        name: 'Mark 2',
                        years: '1959 to 1969',
                        page: 'Jaguar_Mark_2',
                        generations: []
                    }
                ]
            },
            {
                name: 'Aston Martin',
                models: [
                    {
                        name: 'DB5',
                        years: '1963 to 1965',
                        page: 'Aston_Martin_DB5',
                        generations: []
                    },
                    {
                        name: 'DB9',
                        years: '2004 to 2016',
                        page: 'Aston_Martin_DB9',
                        generations: []
                    },
                    {
                        name: 'Vantage (2005)',
                        years: '2005 to 2018',
                        page: 'Aston_Martin_Vantage_(2005)',
                        generations: []
                    }
                ]
            },
            {
                name: 'Rolls-Royce',
                models: [
                    {
                        name: 'Silver Ghost',
                        years: '1906 to 1926',
                        page: 'Rolls-Royce_Silver_Ghost',
                        generations: []
                    },
                    {
                        name: 'Silver Shadow',
                        years: '1965 to 1980',
                        page: 'Rolls-Royce_Silver_Shadow',
                        generations: []
                    },
                    {
                        name: 'Phantom VII',
                        years: '2003 to 2017',
                        page: 'Rolls-Royce_Phantom_VII',
                        generations: []
                    }
                ]
            }
        ]
    },
    {
        name: 'Vatican City',
        flag: '🇻🇦',
        continent: 'europe',
        page: 'Vatican_City',
        brands: []
    }
];
