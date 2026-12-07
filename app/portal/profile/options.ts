// Dropdown values of the partner form, copied once from the backend (portal-backend-nest,
// src/partner/constants). Keep in sync if those lists change.

export type Option = { value: string; label: string };

const toOptions = (values: string[]): Option[] =>
  values.map((value) => ({ value, label: value }));

// PARTNER_COUNTRIES (partner-code.constant.ts). The full name is what the API saves.
export const COUNTRY_OPTIONS: Option[] = toOptions([
  "Afghanistan","Albania","Algeria","American Samoa","Andorra","Angola","Anguilla","Antarctica",
  "Antigua and Barbuda","Argentina","Armenia","Aruba","Australia","Austria","Azerbaijan","Bahamas",
  "Bahrain","Bangladesh","Barbados","Belarus","Belgium","Belize","Benin","Bermuda","Bhutan",
  "Bolivia, Plurinational State of","Bonaire, Sint Eustatius and Saba","Bosnia and Herzegovina",
  "Botswana","Bouvet Island","Brazil","British Indian Ocean Territory","Brunei Darussalam","Bulgaria",
  "Burkina Faso","Burundi","Cabo Verde","Cambodia","Cameroon","Canada","Cayman Islands",
  "Central African Republic","Chad","Chile","China","Christmas Island","Cocos (Keeling) Islands",
  "Colombia","Comoros","Congo","Congo, The Democratic Republic of the","Cook Islands","Costa Rica",
  "Croatia","Cuba","Curaçao","Cyprus","Czechia","Côte d'Ivoire","Denmark","Djibouti","Dominica",
  "Dominican Republic","Ecuador","Egypt","El Salvador","Equatorial Guinea","Eritrea","Estonia",
  "Eswatini","Ethiopia","Falkland Islands (Malvinas)","Faroe Islands","Fiji","Finland","France",
  "French Guiana","French Polynesia","French Southern Territories","Gabon","Gambia","Georgia",
  "Germany","Ghana","Gibraltar","Greece","Greenland","Grenada","Guadeloupe","Guam","Guatemala",
  "Guernsey","Guinea","Guinea-Bissau","Guyana","Haiti","Heard Island and McDonald Islands",
  "Holy See (Vatican City State)","Honduras","Hong Kong","Hungary","Iceland","India","Indonesia",
  "Iran, Islamic Republic of","Iraq","Ireland","Isle of Man","Israel","Italy","Jamaica","Japan",
  "Jersey","Jordan","Kazakhstan","Kenya","Kiribati","Korea, Democratic People's Republic of",
  "Korea, Republic of","Kuwait","Kyrgyzstan","Lao People's Democratic Republic","Latvia","Lebanon",
  "Lesotho","Liberia","Libya","Liechtenstein","Lithuania","Luxembourg","Macao","Madagascar","Malawi",
  "Malaysia","Maldives","Mali","Malta","Marshall Islands","Martinique","Mauritania","Mauritius",
  "Mayotte","Mexico","Micronesia, Federated States of","Moldova, Republic of","Monaco","Mongolia",
  "Montenegro","Montserrat","Morocco","Mozambique","Myanmar","Namibia","Nauru","Nepal","Netherlands",
  "New Caledonia","New Zealand","Nicaragua","Niger","Nigeria","Niue","Norfolk Island",
  "North Macedonia","Northern Mariana Islands","Norway","Oman","Pakistan","Palau",
  "Palestine, State of","Panama","Papua New Guinea","Paraguay","Peru","Philippines","Pitcairn",
  "Poland","Portugal","Puerto Rico","Qatar","Romania","Russian Federation","Rwanda","Réunion",
  "Saint Barthélemy","Saint Helena, Ascension and Tristan da Cunha","Saint Kitts and Nevis",
  "Saint Lucia","Saint Martin (French part)","Saint Pierre and Miquelon",
  "Saint Vincent and the Grenadines","Samoa","San Marino","Sao Tome and Principe","Saudi Arabia",
  "Senegal","Serbia","Seychelles","Sierra Leone","Singapore","Sint Maarten (Dutch part)","Slovakia",
  "Slovenia","Solomon Islands","Somalia","South Africa",
  "South Georgia and the South Sandwich Islands","South Sudan","Spain","Sri Lanka","Sudan",
  "Suriname","Svalbard and Jan Mayen","Sweden","Switzerland","Syrian Arab Republic",
  "Taiwan, Province of China","Tajikistan","Tanzania, United Republic of","Thailand","Timor-Leste",
  "Togo","Tokelau","Tonga","Trinidad and Tobago","Tunisia","Turkmenistan","Turks and Caicos Islands",
  "Tuvalu","Türkiye","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States",
  "United States Minor Outlying Islands","Uruguay","Uzbekistan","Vanuatu",
  "Venezuela, Bolivarian Republic of","Viet Nam","Virgin Islands, British","Virgin Islands, U.S.",
  "Wallis and Futuna","Western Sahara","Yemen","Zambia","Zimbabwe","Åland Islands",
]);

// PartnerType (partner-type.constant.ts). The value is what the API saves.
const PARTNER_TYPE_VALUES = [
  "ADMISSION_CONSULTANT","MARKETPLACE","LENDER","VISA_CONSULTANT","FREELANCER","TEST_PREP",
  "FOREX_AGENT","ACCOMMODATION_PROVIDER","IMMIGRATION_CONSULTANT","FINTECH","UNIVERSITY_COLLEGE",
  "UNIVERSITY_REPRESENTATIVE","COACHING_INSTITUTE","STUDENT_COMMUNITY","CONTENT_CREATOR_INFLUENCER",
  "AFFILIATE_PARTNER","CORPORATE_EMPLOYER","HR_RECRUITMENT_AGENCY","RELOCATION_SERVICE_PROVIDER",
  "TRAVEL_AGENCY","FLIGHT_BOOKING_PLATFORM","INSURANCE_PROVIDER_AGENT","BANK_BANKING_PARTNER",
  "CARD_DISTRIBUTOR","PAYMENT_SERVICE_PROVIDER","REMITTANCE_PARTNER","TAX_CONSULTANT",
  "LEGAL_CONSULTANT","DOCUMENT_SERVICE_PROVIDER","CREDENTIAL_EVALUATION_AGENCY","SIM_ESIM_PROVIDER",
  "STUDENT_SERVICES_PLATFORM","ACCOMMODATION_AGENT_BROKER","PROPERTY_MANAGEMENT_COMPANY",
  "UTILITY_SERVICE_PROVIDER","INTERNATIONAL_EDUCATION_ASSOCIATION","PROFESSIONAL_ASSOCIATION",
  "ALUMNI_NETWORK","STUDENT_LOAN_MARKETPLACE","FINANCIAL_ADVISOR","NRI_SERVICES_PROVIDER",
  "INVESTMENT_PLATFORM","GOVERNMENT_CHANNEL","MEDIA_AGENCY",
];

// TODO: the BDE form has its own labels (PARTNER_TYPE_OPTIONS in the internal portal). Copy them
// here if they differ from these.
export const PARTNER_TYPE_OPTIONS: Option[] = PARTNER_TYPE_VALUES.map((value) => ({
  value,
  label: value
    .split("_")
    .map((w) => w.charAt(0) + w.slice(1).toLowerCase())
    .join(" "),
}));

// BankAccountType (prisma schema).
export const ACCOUNT_TYPE_OPTIONS: Option[] = [
  { value: "SAVINGS", label: "Savings" },
  { value: "CURRENT", label: "Current" },
];
