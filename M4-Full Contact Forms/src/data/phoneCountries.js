import { getCountries, getCountryCallingCode } from 'libphonenumber-js'

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' })

export const phoneCountries = getCountries()
  .map((countryCode) => ({
    countryCode,
    name: countryNames.of(countryCode) || countryCode,
    callingCode: getCountryCallingCode(countryCode),
  }))
  .sort((left, right) => {
    if (left.countryCode === 'ES') return -1
    if (right.countryCode === 'ES') return 1
    return left.name.localeCompare(right.name)
  })

export const phoneCountryCodes = new Set(phoneCountries.map(({ countryCode }) => countryCode))
