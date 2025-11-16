import type { Country } from './types';

const BASE_URL = 'https://restcountries.com/v3.1';

export async function getAllCountries(): Promise<Country[]> {
	const response = await fetch(
		`${BASE_URL}/all?fields=name,capital,region,population,flags,cca3,cca2`
	);
	if (!response.ok) {
		throw new Error('Failed to fetch countries');
	}
	return response.json();
}

export async function getCountryByCode(code: string): Promise<Country> {
	const response = await fetch(
		`${BASE_URL}/alpha/${code}?fields=name,capital,region,subregion,population,flags,cca3,cca2,tld,currencies,languages,borders`
	);
	if (!response.ok) {
		throw new Error('Failed to fetch country');
	}
	return response.json();
}

export async function getCountriesByCodes(codes: string[]): Promise<Country[]> {
	const response = await fetch(
		`${BASE_URL}/alpha?codes=${codes.join(',')}&fields=name,cca3,cca2`
	);
	if (!response.ok) {
		throw new Error('Failed to fetch countries');
	}
	return response.json();
}

export async function searchCountries(query: string): Promise<Country[]> {
	const response = await fetch(
		`${BASE_URL}/name/${query}?fields=name,capital,region,population,flags,cca3,cca2`
	);
	if (!response.ok) {
		if (response.status === 404) {
			return [];
		}
		throw new Error('Failed to search countries');
	}
	return response.json();
}

export async function getCountriesByRegion(region: string): Promise<Country[]> {
	const response = await fetch(
		`${BASE_URL}/region/${region}?fields=name,capital,region,population,flags,cca3,cca2`
	);
	if (!response.ok) {
		throw new Error('Failed to fetch countries by region');
	}
	return response.json();
}
