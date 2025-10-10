// Region coordinates mapping (latitude, longitude)
export const regionCoordinates: { [key: string]: { lat: number; lon: number; name: string } } = {
  'Central Africa': { lat: 0, lon: 15, name: 'Central Africa' },
  'West Africa': { lat: 10, lon: -10, name: 'West Africa' },
  'East Africa': { lat: 0, lon: 35, name: 'East Africa' },
  'Austral Africa': { lat: -25, lon: 25, name: 'Austral Africa' },
  'Maghreb': { lat: 30, lon: 5, name: 'Maghreb' },
  'South America': { lat: -15, lon: -60, name: 'South America' },
  'North America': { lat: 45, lon: -100, name: 'North America' },
  'Europe': { lat: 50, lon: 10, name: 'Europe' },
  'Asia East': { lat: 35, lon: 110, name: 'Asia East' },
  'Asia South': { lat: 20, lon: 80, name: 'Asia South' },
  'Asia West': { lat: 30, lon: 50, name: 'Asia West' },
  'Oceania': { lat: -25, lon: 140, name: 'Oceania' }
};

// Convert lat/lon to 3D coordinates on sphere
export function latLonToVector3(lat: number, lon: number, radius: number = 5.1): { x: number; y: number; z: number } {
  const phi = (90 - lat) * Math.PI / 180;
  const theta = (180 - lon) * Math.PI / 180;
  
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  
  return { x, y, z };
}


