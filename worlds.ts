export type WorldObject = { id: string; type: string; name: string; x: number; y: number; z: number; color: string; scale: number };
export type World = { id: string; name: string; description: string; mood: string; weather: string; time: string; door: string; objects: WorldObject[]; updatedAt: string };
export const STORAGE_KEY = 'the-door-worlds-v1';
export const starterWorld: World = {
  id: 'first-world', name: 'The Hollow Garden', description: 'A quiet garden hidden beyond an ancient gothic doorway.', mood: 'Gothic', weather: 'Fog', time: 'Midnight', door: 'Gothic', updatedAt: new Date().toISOString(),
  objects: [
    { id: 'tree-1', type: 'tree', name: 'Moonlit tree', x: -2.4, y: 0, z: -1.5, color: '#51445f', scale: 1.15 },
    { id: 'crystal-1', type: 'crystal', name: 'Violet crystal', x: 2, y: 0, z: -1, color: '#9b6bff', scale: 1 },
    { id: 'rock-1', type: 'rock', name: 'Old stone', x: 0.7, y: 0, z: 1.4, color: '#66616d', scale: 1.1 }
  ]
};
export function loadWorlds(): World[] {
  if (typeof window === 'undefined') return [starterWorld];
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) as World[] : [starterWorld]; } catch { return [starterWorld]; }
}
export function saveWorlds(worlds: World[]) { if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(worlds)); }
