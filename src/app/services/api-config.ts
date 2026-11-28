const DEFAULT_API_URL = 'http://45.231.184.246:3000';

export function getApiUrl(): string {
  return DEFAULT_API_URL;
}

export function getServerIP(): string {
  try {
    return new URL(DEFAULT_API_URL).hostname;
  } catch (e) {
    return 'localhost';
  }
}
