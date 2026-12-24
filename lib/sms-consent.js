import { parsePhoneNumberFromString } from 'libphonenumber-js/max';

export const SMS_SENDER = 'Projekts Vision Private Limited';
export const SMS_PURPOSE = 'inquiry_and_client_projects';
export const SMS_VERSION = '2026-12-20-v1';
// The representative supplied this exact abbreviated display name for the checkbox.
export const SMS_DISCLOSURE = 'I agree to receive text messages from Projekts Vision Pvt. Ltd. about my inquiry and any subsequent client-project updates at the number provided. Message frequency varies. Message and data rates may apply. Reply STOP to opt out, HELP for help.';
export const SMS_PHONE_ERROR = 'For texts, enter a valid US number or include + and your country code. You can also uncheck SMS.';
export const REQUIRED_PHONE_ERROR = 'Please enter a valid mobile or WhatsApp number (include + and country code outside US/Canada).';

export function smsNumber(value) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > 60) return null;
  const number = parsePhoneNumberFromString(value.trim(), { defaultCountry: 'US', extract: false });
  return number?.isValid() && !number.ext ? number.number : null;
}

export function normalizeRequiredPhone(value) {
  return smsNumber(value);
}

// Preserve optional free-form callback details for inquiries that do not authorize texts.
export function validateSms(body, errors) {
  if (body?.smsConsent !== undefined && typeof body.smsConsent !== 'boolean') {
    errors.smsConsent = 'SMS consent must be a boolean.';
  }
  const granted = body?.smsConsent === true;
  const number = smsNumber(body?.phone);
  if (granted && !number) errors.phone = SMS_PHONE_ERROR;
  return { granted, number, present: typeof body?.smsConsent === 'boolean' };
}
