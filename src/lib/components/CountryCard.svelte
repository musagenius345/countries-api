<script lang="ts">
	import type { Country } from '$lib/types';

	export let country: Country;
</script>

<a
	href="/country/{country.cca3.toLowerCase()}"
	class="country-card bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
>
	<div class="flag-container">
		<img src={country.flags.svg} alt={country.flags.alt || `Flag of ${country.name.common}`} />
	</div>
	<div class="p-6">
		<h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">{country.name.common}</h2>
		<div class="space-y-1 text-sm">
			<p class="text-gray-700 dark:text-gray-300">
				<span class="font-semibold">Population:</span>
				{country.population.toLocaleString()}
			</p>
			<p class="text-gray-700 dark:text-gray-300">
				<span class="font-semibold">Region:</span>
				{country.region}
			</p>
			{#if country.capital && country.capital.length > 0}
				<p class="text-gray-700 dark:text-gray-300">
					<span class="font-semibold">Capital:</span>
					{country.capital[0]}
				</p>
			{/if}
		</div>
	</div>
</a>

<style>
	.country-card {
		display: block;
		text-decoration: none;
	}

	.flag-container {
		width: 100%;
		height: 160px;
		overflow: hidden;
	}

	.flag-container img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>
