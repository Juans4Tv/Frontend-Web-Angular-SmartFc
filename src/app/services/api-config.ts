export function getApiUrl(): string {
  const ipServer = localStorage.getItem("IPSERVER");
  return `http://${ipServer || 'localhost'}:3000`;
}
