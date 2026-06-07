import { useState, useEffect, useCallback } from 'react'
import { getData, setData } from '../utils/api'
export function useNote(key, def) {
  const [v, setV] = useState(def); const [loaded, setLoaded] = useState(false)
  useEffect(() => { const s = getData(key); if (s !== null) setV(s); setLoaded(true) }, [key])
  const set = useCallback((nv) => { setV(nv); setData(key, nv) }, [key])
  return [v, set, loaded]
}
export function useCharacterNote(id) { return useNote('notes_' + id, '') }
export function useMainNote(id) { return useNote('main_notes_' + id, '') }
export function useMatchupNote(a, b) { return useNote('matchup_' + a + '_vs_' + b, '') }
export function useUserMains() { return useNote('user_mains', []) }
export function usePlayerList() { return useNote('player_list', []) }
export function usePlayerNote(id) { return useNote('player_notes_' + id, '') }
export function usePlayerCharNote(p, c) { return useNote('player_notes_' + p + '_' + c, '') }
const ARMANDO = { id: 'default_armando', name: 'Armando', imageUrl: '/portraits/Armando.png', modUrl: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3607712286', createdAt: '2024-01-01T00:00:00.000Z' }
export function useWorkshopCharacters() { return useNote('workshop_characters', [ARMANDO]) }
export function useWorkshopCharacterNote(id) { return useNote('notes_workshop_' + id, '') }
export function useMatchupChart() { return useNote('matchup_chart', {}) }
export function useSessions() { return useNote('sessions', []) }
export function useCombos() { return useNote('combos', {}) }
export function useTierLists() { return useNote('tier_lists', { default: { S: [], A: [], B: [], C: [], D: [], F: [], unranked: [] } }) }

// Compatibility shims
export function clearNotesCache() {}
export function exportNotes() { const a = document.createElement('a'); a.href = 'data:text/plain,'; a.click() }
export async function importNotes() { return { ok: true } }
export function useServerNote(key, defaultValue) { return useNote(key, defaultValue) }
