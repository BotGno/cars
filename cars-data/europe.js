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
        brands: []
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
        brands: []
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
        brands: []
    },
    {
        name: 'Croatia',
        flag: '🇭🇷',
        continent: 'europe',
        page: 'Automotive_industry_in_Croatia',
        brands: []
    },
    {
        name: 'Czech Republic',
        flag: '🇨🇿',
        continent: 'europe',
        page: 'Automotive_industry_in_the_Czech_Republic',
        brands: []
    },
    {
        name: 'Denmark',
        flag: '🇩🇰',
        continent: 'europe',
        page: 'Denmark',
        brands: []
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
        brands: []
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
    },
    {
        name: 'Greece',
        flag: '🇬🇷',
        continent: 'europe',
        page: 'Greece',
        brands: []
    },
    {
        name: 'Hungary',
        flag: '🇭🇺',
        continent: 'europe',
        page: 'Automotive_industry_in_Hungary',
        brands: []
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
        brands: []
    },
    {
        name: 'Italy',
        flag: '🇮🇹',
        continent: 'europe',
        page: 'Automotive_industry_in_Italy',
        brands: []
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
        brands: []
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
        brands: []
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
        brands: []
    },
    {
        name: 'Poland',
        flag: '🇵🇱',
        continent: 'europe',
        page: 'Automotive_industry_in_Poland',
        brands: []
    },
    {
        name: 'Portugal',
        flag: '🇵🇹',
        continent: 'europe',
        page: 'Portugal',
        brands: []
    },
    {
        name: 'Romania',
        flag: '🇷🇴',
        continent: 'europe',
        page: 'Automotive_industry_in_Romania',
        brands: []
    },
    {
        name: 'Russia',
        flag: '🇷🇺',
        continent: 'europe',
        page: 'Automotive_industry_in_Russia',
        brands: []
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
        brands: []
    },
    {
        name: 'Slovakia',
        flag: '🇸🇰',
        continent: 'europe',
        page: 'Automotive_industry_in_Slovakia',
        brands: []
    },
    {
        name: 'Slovenia',
        flag: '🇸🇮',
        continent: 'europe',
        page: 'Slovenia',
        brands: []
    },
    {
        name: 'Spain',
        flag: '🇪🇸',
        continent: 'europe',
        page: 'Automotive_industry_in_Spain',
        brands: []
    },
    {
        name: 'Sweden',
        flag: '🇸🇪',
        continent: 'europe',
        page: 'Automotive_industry_in_Sweden',
        brands: []
    },
    {
        name: 'Switzerland',
        flag: '🇨🇭',
        continent: 'europe',
        page: 'Switzerland',
        brands: []
    },
    {
        name: 'Ukraine',
        flag: '🇺🇦',
        continent: 'europe',
        page: 'Automotive_industry_in_Ukraine',
        brands: []
    },
    {
        name: 'United Kingdom',
        flag: '🇬🇧',
        continent: 'europe',
        page: 'Automotive_industry_in_the_United_Kingdom',
        brands: []
    },
    {
        name: 'Vatican City',
        flag: '🇻🇦',
        continent: 'europe',
        page: 'Vatican_City',
        brands: []
    }
];
