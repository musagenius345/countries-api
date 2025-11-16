<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { getCountryByCode, getCountriesByCodes } from '$lib/api';
	import type { Country } from '$lib/types';

	let country: Country | null = null;
	let borderCountries: Country[] = [];
	let loading = true;
	let error = '';

	$: slug = $page.params.slug;

	$: if (slug) {
		loadCountry(slug);
	}

	async function loadCountry(code: string) {
		try {
			loading = true;
			error = '';
			country = await getCountryByCode(code.toUpperCase());

			// Load border countries if they exist
			if (country.borders && country.borders.length > 0) {
				borderCountries = await getCountriesByCodes(country.borders);
			} else {
				borderCountries = [];
			}
		} catch (e) {
			error = 'Failed to load country details. Please try again.';
			console.error(e);
		} finally {
			loading = false;
		}
	}

	function goBack() {
		goto('/');
	}

	function navigateToBorder(code: string) {
		goto(`/country/${code.toLowerCase()}`);
	}
</script>

<svelte:head>
	<title>{country ? country.name.common : 'Country Details'} | Where in the world?</title>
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
		<!-- Back Button -->
		<button
			on:click={goBack}
			class="mb-8 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md rounded-md hover:shadow-lg transition-shadow flex items-center gap-2"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				fill="none"
				viewBox="0 0 24 24"
				stroke-width="1.5"
				stroke="currentColor"
				class="w-5 h-5"
			>
				<path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
			</svg>
			Back
		</button>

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
		{:else if country}
			<!-- Country Details -->
			<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
				<!-- Flag -->
				<div class="w-full">
					<img
						src={country.flags.svg}
						alt={country.flags.alt || `Flag of ${country.name.common}`}
						class="w-full shadow-lg rounded-md"
					/>
				</div>

				<!-- Information -->
				<div>
					<h2 class="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
						{country.name.common}
					</h2>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
						<!-- Left Column -->
						<div class="space-y-2">
							<p class="text-gray-700 dark:text-gray-300">
								<span class="font-semibold">Native Name:</span>
								{#if country.name.nativeName}
									{Object.values(country.name.nativeName)[0]?.common || country.name.common}
								{:else}
									{country.name.common}
								{/if}
							</p>
							<p class="text-gray-700 dark:text-gray-300">
								<span class="font-semibold">Population:</span>
								{country.population.toLocaleString()}
							</p>
							<p class="text-gray-700 dark:text-gray-300">
								<span class="font-semibold">Region:</span>
								{country.region}
							</p>
							{#if country.subregion}
								<p class="text-gray-700 dark:text-gray-300">
									<span class="font-semibold">Sub Region:</span>
									{country.subregion}
								</p>
							{/if}
							{#if country.capital && country.capital.length > 0}
								<p class="text-gray-700 dark:text-gray-300">
									<span class="font-semibold">Capital:</span>
									{country.capital.join(', ')}
								</p>
							{/if}
						</div>

						<!-- Right Column -->
						<div class="space-y-2">
							{#if country.tld && country.tld.length > 0}
								<p class="text-gray-700 dark:text-gray-300">
									<span class="font-semibold">Top Level Domain:</span>
									{country.tld.join(', ')}
								</p>
							{/if}
							{#if country.currencies}
								<p class="text-gray-700 dark:text-gray-300">
									<span class="font-semibold">Currencies:</span>
									{Object.values(country.currencies)
										.map((c) => c.name)
										.join(', ')}
								</p>
							{/if}
							{#if country.languages}
								<p class="text-gray-700 dark:text-gray-300">
									<span class="font-semibold">Languages:</span>
									{Object.values(country.languages).join(', ')}
								</p>
							{/if}
						</div>
					</div>

					<!-- Border Countries -->
					{#if borderCountries.length > 0}
						<div>
							<h3 class="font-semibold mb-3 text-gray-900 dark:text-white">Border Countries:</h3>
							<div class="flex flex-wrap gap-2">
								{#each borderCountries as border}
									<button
										on:click={() => navigateToBorder(border.cca3)}
										class="px-6 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-md rounded-md hover:shadow-lg transition-shadow"
									>
										{border.name.common}
									</button>
								{/each}
							</div>
						</div>
					{/if}
				</div>
			</div>
		{/if}
	</main>
</div>
