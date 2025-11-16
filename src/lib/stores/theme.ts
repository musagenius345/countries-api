import { writable } from 'svelte/store';
import { browser } from '$app/environment';

const storedTheme = browser ? localStorage.getItem('theme') : null;
const prefersDark = browser ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;

export const theme = writable<'light' | 'dark'>(
	(storedTheme as 'light' | 'dark') || (prefersDark ? 'dark' : 'light')
);

theme.subscribe((value) => {
	if (browser) {
		localStorage.setItem('theme', value);
		if (value === 'dark') {
			document.documentElement.classList.add('dark');
		} else {
			document.documentElement.classList.remove('dark');
		}
	}
});

export function toggleTheme() {
	theme.update((current) => (current === 'light' ? 'dark' : 'light'));
}
