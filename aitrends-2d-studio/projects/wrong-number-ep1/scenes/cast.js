// cast.js — Wrong Number, episode 1. Maya is the series lead: this exact object is reused unchanged in every episode.
import { person } from '/library/cast/index.js';
export const MAYA = person('woman_bun', 'nurse', { name: 'MAYA', skin: 'tan', hairColor: 'black', remove: ['glasses'], color: '#5ac8c8', legs: '#5ac8c8', prop: null });
// Dr. Hale is only a voice behind the door in episode 1.
export const HALE = person('man_beard', 'doctor', { name: 'HALE', prop: null });
