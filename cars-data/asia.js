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
        brands: []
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
        brands: []
    },
    {
        name: 'Indonesia',
        flag: '🇮🇩',
        continent: 'asia',
        page: 'Automotive_industry_in_Indonesia',
        brands: []
    },
    {
        name: 'Iran',
        flag: '🇮🇷',
        continent: 'asia',
        page: 'Automotive_industry_in_Iran',
        brands: []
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
        brands: []
    },
    {
        name: 'Japan',
        flag: '🇯🇵',
        continent: 'asia',
        page: 'Automotive_industry_in_Japan',
        brands: []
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
        brands: []
    },
    {
        name: 'Malaysia',
        flag: '🇲🇾',
        continent: 'asia',
        page: 'Automotive_industry_in_Malaysia',
        brands: []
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
        brands: []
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
        brands: []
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
        brands: []
    },
    {
        name: 'Sri Lanka',
        flag: '🇱🇰',
        continent: 'asia',
        page: 'Sri_Lanka',
        brands: []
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
        brands: []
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
        brands: []
    },
    {
        name: 'Turkey',
        flag: '🇹🇷',
        continent: 'asia',
        page: 'Automotive_industry_in_Turkey',
        brands: []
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
        brands: []
    },
    {
        name: 'Vietnam',
        flag: '🇻🇳',
        continent: 'asia',
        page: 'Automotive_industry_in_Vietnam',
        brands: []
    },
    {
        name: 'Yemen',
        flag: '🇾🇪',
        continent: 'asia',
        page: 'Yemen',
        brands: []
    }
];
