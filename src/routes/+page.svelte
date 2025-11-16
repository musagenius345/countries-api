<script lang="ts">
	import { onMount } from 'svelte';
	import CountryCard from '$lib/components/CountryCard.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { getAllCountries, searchCountries, getCountriesByRegion } from '$lib/api';
	import type { Country } from '$lib/types';

	let countries: Country[] = [];
	let filteredCountries: Country[] = [];
	let searchQuery = '';
	let selectedRegion = '';
	let loading = true;
	let error = '';

	const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

	onMount(async () => {
		await loadCountries();
	});

	async function loadCountries() {
		try {
			loading = true;
			error = '';
			countries = await getAllCountries();
			filteredCountries = countries;
		} catch (e) {
			error = 'Failed to load countries. Please try again.';
			console.error(e);
		} finally {
			loading = false;
		}
	}

	async function handleSearch() {
		if (!searchQuery.trim()) {
			filteredCountries = countries;
			return;
		}

		try {
			loading = true;
			error = '';
			const results = await searchCountries(searchQuery.trim());
			filteredCountries = results;
		} catch (e) {
			error = 'Search failed. Please try again.';
			console.error(e);
		} finally {
			loading = false;
		}
	}

	async function handleRegionFilter() {
		if (!selectedRegion) {
			filteredCountries = countries;
			return;
		}

		try {
			loading = true;
			error = '';
			const results = await getCountriesByRegion(selectedRegion);
			filteredCountries = results;
		} catch (e) {
			error = 'Failed to filter by region. Please try again.';
			console.error(e);
		} finally {
			loading = false;
		}
	}

	function resetFilters() {
		searchQuery = '';
		selectedRegion = '';
		filteredCountries = countries;
	}
</script>

<svelte:head>
	<title>Where in the world?</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
	<!-- Header -->
	<header class="bg-white dark:bg-gray-800 shadow-md">
		<div class="container mx-auto px-4 py-6 flex justify-between items-center">
			<h1 class="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
				Where in the world?
			</h1>
			<ThemeToggle />
		</div>
	</header>

	<!-- Main Content -->
	<main class="container mx-auto px-4 py-8">
		<!-- Search and Filter Controls -->
		<div class="flex flex-col md:flex-row gap-4 md:gap-8 mb-8">
			<!-- Search -->
			<div class="flex-1">
				<div class="relative">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						fill="none"
						viewBox="0 0 24 24"
						stroke-width="1.5"
						stroke="currentColor"
						class="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
						/>
					</svg>
					<input
						type="text"
						bind:value={searchQuery}
						on:input={handleSearch}
						placeholder="Search for a country..."
						class="w-full pl-12 pr-4 py-3 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
					/>
				</div>
			</div>

			<!-- Region Filter -->
			<div class="md:w-64">
				<select
					bind:value={selectedRegion}
					on:change={handleRegionFilter}
					class="w-full px-4 py-3 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
				>
					<option value="">Filter by Region</option>
					{#each regions as region}
						<option value={region}>{region}</option>
					{/each}
				</select>
			</div>

			<!-- Reset Button -->
			{#if searchQuery || selectedRegion}
				<button
					on:click={resetFilters}
					class="px-4 py-3 rounded-md bg-blue-500 text-white shadow-md hover:bg-blue-600 transition-colors"
				>
					Reset
				</button>
			{/if}
		</div>

		<!-- Error Message -->
		{#if error}
			<div class="bg-red-100 dark:bg-red-900 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded mb-8">
				{error}
			</div>
		{/if}

		<!-- Loading State -->
		{#if loading}
			<div class="flex justify-center items-center py-20">
				<div class="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
			</div>
		{:else if filteredCountries.length === 0}
			<!-- No Results -->
			<div class="text-center py-20">
				<p class="text-xl text-gray-600 dark:text-gray-400">No countries found.</p>
			</div>
		{:else}
			<!-- Countries Grid -->
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
				{#each filteredCountries as country (country.cca3)}
					<CountryCard {country} />
				{/each}
			</div>
		{/if}
	</main>
</div>
