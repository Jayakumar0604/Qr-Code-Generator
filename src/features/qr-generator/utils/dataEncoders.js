/**
 * Data encoders for standard QR formats
 */

export const encodeWiFi = ({ ssid, password, encryption, hidden }) => {
  if (!ssid) return '';
  // Format: WIFI:S:SSID;T:WPA;P:PASSWORD;H:true;;
  let qrText = `WIFI:S:${escapeValue(ssid)};`;
  if (encryption && encryption !== 'none') {
    qrText += `T:${encryption};`;
    if (password) {
      qrText += `P:${escapeValue(password)};`;
    }
  } else {
    qrText += 'T:nopass;';
  }
  if (hidden) {
    qrText += 'H:true;';
  }
  qrText += ';';
  return qrText;
};

export const encodeVCard = ({ firstName, lastName, phone, email, company, title, website, address }) => {
  const parts = [
    'BEGIN:VCARD',
    'VERSION:3.0',
  ];

  const fn = [firstName, lastName].filter(Boolean).join(' ');
  if (fn) {
    parts.push(`N:${lastName || ''};${firstName || ''};;;`);
    parts.push(`FN:${fn}`);
  }
  if (company) parts.push(`ORG:${company}`);
  if (title) parts.push(`TITLE:${title}`);
  if (phone) parts.push(`TEL;TYPE=CELL:${phone}`);
  if (email) parts.push(`EMAIL;TYPE=PREF,INTERNET:${email}`);
  if (website) parts.push(`URL:${website}`);
  if (address) parts.push(`ADR;TYPE=WORK:;;${escapeVCardField(address)};;;;`);

  parts.push('END:VCARD');
  return parts.join('\n');
};

export const encodeEmail = ({ email, subject, body }) => {
  if (!email) return '';
  const urlParams = [];
  if (subject) urlParams.push(`subject=${encodeURIComponent(subject)}`);
  if (body) urlParams.push(`body=${encodeURIComponent(body)}`);
  
  const query = urlParams.length > 0 ? `?${urlParams.join('&')}` : '';
  return `mailto:${email}${query}`;
};

export const encodeSMS = ({ phone, message }) => {
  if (!phone) return '';
  return `SMSTO:${phone}:${message || ''}`;
};

export const encodePhone = (phone) => {
  if (!phone) return '';
  return `tel:${phone}`;
};

/**
 * Escapes characters for WiFi format
 */
function escapeValue(val) {
  if (!val) return '';
  return val.replace(/\\/g, '\\\\')
            .replace(/;/g, '\\;')
            .replace(/:/g, '\\:')
            .replace(/,/g, '\\,');
}

/**
 * Escapes commas and semicolons in vCard fields
 */
function escapeVCardField(val) {
  if (!val) return '';
  return val.replace(/\\/g, '\\\\')
            .replace(/;/g, '\\;')
            .replace(/,/g, '\\,')
            .replace(/\n/g, '\\n');
}
