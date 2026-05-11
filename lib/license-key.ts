const LICENSE_KEY_STORAGE_KEY = 'atribot_license_key';
const VALID_LICENSE_KEY_PATTERN = /^[A-Z0-9]{12}$/;

// Sample valid license keys for demo (in production, this would be validated against a database)
const VALID_LICENSE_KEYS = new Set([
  'ATRIBOT123456',
  'STEMKIT789012',
  'ROBOTICS345678',
  'CIRCUIT901234',
  'TEST12345678',
  'DEMOKEY123456',
  'SAMPLE123456',
]);

export function validateLicenseKey(key: string): boolean {
  const trimmedKey = key.trim().toUpperCase();
  
  console.log('Validating license key:', trimmedKey);
  console.log('Format valid:', VALID_LICENSE_KEY_PATTERN.test(trimmedKey));
  console.log('Key in valid set:', VALID_LICENSE_KEYS.has(trimmedKey));
  
  // Check format: exactly 12 alphanumeric characters
  if (!VALID_LICENSE_KEY_PATTERN.test(trimmedKey)) {
    return false;
  }
  
  // Check if it's a valid license key
  return VALID_LICENSE_KEYS.has(trimmedKey);
}

export function saveLicenseKey(key: string): void {
  const trimmedKey = key.trim().toUpperCase();
  if (validateLicenseKey(trimmedKey)) {
    localStorage.setItem(LICENSE_KEY_STORAGE_KEY, trimmedKey);
  }
}

export function getStoredLicenseKey(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(LICENSE_KEY_STORAGE_KEY);
}

export function hasValidLicense(): boolean {
  const storedKey = getStoredLicenseKey();
  if (!storedKey) return false;
  return validateLicenseKey(storedKey);
}

export function clearLicenseKey(): void {
  localStorage.removeItem(LICENSE_KEY_STORAGE_KEY);
}
