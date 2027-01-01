import { string } from '@resourge/schema';
import { pt_PT, type PhoneNumberInfo } from '@resourge/schema/phoneNumbers';
import { PT, type PostalCodeInfo } from '@resourge/schema/postalCodes';

const name = string().test((value) => value.length > 0 ? true : []);

// @ts-expect-error A string schema cannot be assigned to a symbol.
const invalid: symbol = name;

const phone: PhoneNumberInfo = pt_PT;
const postal: PostalCodeInfo = PT;
