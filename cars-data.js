// The cars on the site, by country and brand. The home page draws itself from this list.
// Load this before the script that uses it.

// To add a country, copy one. "continent" is the data-continent of its dial in index.html.
// To add a car, copy a model. "page" is the last part of its Wikipedia address.
const countries = [
    {
        name: 'Germany',
        flag: '🇩🇪',
        continent: 'europe',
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
                    }
                ]
            }
        ]
    }
];
