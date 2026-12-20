'use client';

import { useId } from 'react';
import { SMS_DISCLOSURE } from '../../lib/sms-consent';
import './SmsConsent.css';

export default function SmsConsent({ checked, onChange }) {
  const id = useId();
  return (
    <div className="pv-sms">
      <label htmlFor={id}>
        <input id={id} name="smsConsent" type="checkbox" autoComplete="off"
          checked={checked} onChange={event => onChange(event.target.checked)} />
        <span><strong>SMS (optional)</strong> {SMS_DISCLOSURE}</span>
      </label>
      <p>
        Outside the US, include + and the country code.<br />
        <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
        {' · '}
        <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>
      </p>
    </div>
  );
}
