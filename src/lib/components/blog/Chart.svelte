<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	
	interface Props {
		data: { label: string; value: number; color?: string }[];
		type?: 'bar' | 'hbar' | 'pie' | 'donut' | 'line' | 'progress' | 'comparison';
		title?: string;
		height?: number;
		maxValue?: number | undefined;
		showPercentage?: boolean;
		unit?: string;
		// For comparison chart - second dataset
		compareData?: { label: string; value: number; color?: string }[] | undefined;
		legend?: string[];
	}

	let {
		data,
		type = 'bar',
		title = '',
		height = 300,
		maxValue = undefined,
		showPercentage = true,
		unit = '',
		compareData = undefined,
		legend = ['Series 1', 'Series 2']
	}: Props = $props();

	let hoveredIndex: number | null = $state(null);
	let hoveredSeries: number = $state(0);
	let tooltipX = $state(0);
	let tooltipY = $state(0);
	let chartContainer: HTMLElement | undefined = $state();

	const defaultColors = [
		'#7287fd', // lavender
		'#cba6f7', // mauve
		'#89b4fa', // blue
		'#a6e3a1', // green
		'#f9e2af', // yellow
		'#fab387', // peach
		'#f38ba8', // red
		'#94e2d5' // teal
	];

	let allValues = $derived(compareData
		? [...data.map((d) => d.value), ...compareData.map((d) => d.value)]
		: data.map((d) => d.value));
	let computedMaxValue = $derived(maxValue ?? Math.max(...allValues));
	let total = $derived(data.reduce((sum, d) => sum + d.value, 0));

	function getColor(index: number, customColor?: string): string {
		return customColor || defaultColors[index % defaultColors.length];
	}

	// For pie/donut chart
	function getPieSlices(data: { label: string; value: number; color?: string }[]) {
		let currentAngle = 0;
		return data.map((d, i) => {
			const angle = (d.value / total) * 360;
			const startAngle = currentAngle;
			currentAngle += angle;
			return {
				...d,
				startAngle,
				endAngle: currentAngle,
				color: getColor(i, d.color)
			};
		});
	}

	function polarToCartesian(cx: number, cy: number, r: number, angle: number) {
		const rad = ((angle - 90) * Math.PI) / 180;
		return {
			x: cx + r * Math.cos(rad),
			y: cy + r * Math.sin(rad)
		};
	}

	function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
		const start = polarToCartesian(cx, cy, r, endAngle);
		const end = polarToCartesian(cx, cy, r, startAngle);
		const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
		return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
	}

	function describeDonutArc(
		cx: number,
		cy: number,
		outerR: number,
		innerR: number,
		startAngle: number,
		endAngle: number
	) {
		const outerStart = polarToCartesian(cx, cy, outerR, endAngle);
		const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
		const innerStart = polarToCartesian(cx, cy, innerR, endAngle);
		const innerEnd = polarToCartesian(cx, cy, innerR, startAngle);
		const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
		return `M ${outerStart.x} ${outerStart.y} A ${outerR} ${outerR} 0 ${largeArc} 0 ${outerEnd.x} ${outerEnd.y} L ${innerEnd.x} ${innerEnd.y} A ${innerR} ${innerR} 0 ${largeArc} 1 ${innerStart.x} ${innerStart.y} Z`;
	}

	function handleInteraction(event: MouseEvent | TouchEvent, index: number, series: number = 0) {
		hoveredIndex = index;
		hoveredSeries = series;
		if (event instanceof MouseEvent) {
			tooltipX = event.clientX;
			tooltipY = event.clientY;
		} else if (event.touches && event.touches[0]) {
			tooltipX = event.touches[0].clientX;
			tooltipY = event.touches[0].clientY;
		}
	}

	function handleMouseLeave() {
		hoveredIndex = null;
	}

	function handleClickOutside(event: MouseEvent | TouchEvent) {
		if (chartContainer && !chartContainer.contains(event.target as Node)) {
			hoveredIndex = null;
		}
	}

	onMount(() => {
		document.addEventListener('click', handleClickOutside);
		document.addEventListener('touchstart', handleClickOutside);
	});

	onDestroy(() => {
		document.removeEventListener('click', handleClickOutside);
		document.removeEventListener('touchstart', handleClickOutside);
	});

	let pieSlices = $derived(type === 'pie' || type === 'donut' ? getPieSlices(data) : []);
	let hoveredItem =
		$derived(hoveredIndex !== null
			? hoveredSeries === 0
				? data[hoveredIndex]
				: compareData?.[hoveredIndex]
			: null);
</script>

<div class="chart-container my-8 relative" bind:this={chartContainer}>
	{#if title}
		<h4 class="text-center font-semibold text-gray-800 dark:text-gray-200 mb-4">{title}</h4>
	{/if}

	<!-- Tooltip -->
	{#if hoveredItem}
		<div
			class="fixed z-50 px-3 py-2 text-sm font-medium text-white bg-gray-900 dark:bg-gray-700 rounded-lg shadow-lg pointer-events-none"
			style="left: {tooltipX + 10}px; top: {tooltipY - 10}px; transform: translateY(-100%);"
		>
			<div class="font-semibold">{hoveredItem.label}</div>
			<div>
				{hoveredItem.value}{unit}{type === 'pie' || type === 'donut'
					? ` (${((hoveredItem.value / total) * 100).toFixed(1)}%)`
					: ''}
			</div>
		</div>
	{/if}

	{#if type === 'bar'}
		<div class="flex items-end justify-center gap-4" style="height: {height}px;">
			{#each data as item, i}
				<div
					class="flex flex-col items-center gap-2 cursor-pointer"
					onmouseenter={(e) => handleInteraction(e, i)}
					onmousemove={(e) => handleInteraction(e, i)}
					onmouseleave={handleMouseLeave}
					ontouchstart={(e) => handleInteraction(e, i)}
					role="img"
					aria-label="{item.label}: {item.value}"
				>
					<div
						class="w-12 md:w-16 rounded-t-md transition-all duration-300"
						class:scale-105={hoveredIndex === i}
						class:opacity-50={hoveredIndex !== null && hoveredIndex !== i}
						style="height: {(item.value / computedMaxValue) *
							(height - 60)}px; background-color: {getColor(i, item.color)};"
					></div>
					<span class="text-xs text-gray-700 dark:text-gray-300 text-center max-w-16 truncate"
						>{item.label}</span
					>
				</div>
			{/each}
		</div>
	{:else if type === 'hbar'}
		<div class="space-y-3">
			{#each data as item, i}
				<div
					class="group cursor-pointer transition-all duration-300"
					class:opacity-40={hoveredIndex !== null && hoveredIndex !== i}
					onmouseenter={(e) => handleInteraction(e, i)}
					onmousemove={(e) => handleInteraction(e, i)}
					onmouseleave={handleMouseLeave}
					role="img"
					aria-label="{item.label}: {item.value}"
				>
					<div class="flex justify-between items-center mb-1">
						<span
							class="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-150"
							class:text-latte-lavender={hoveredIndex === i}
							class:dark:text-mocha-lavender={hoveredIndex === i}
							class:scale-105={hoveredIndex === i}
						>
							{item.label}
						</span>
						<span
							class="text-sm font-semibold tabular-nums transition-all duration-300"
							class:scale-110={hoveredIndex === i}
							style="color: {hoveredIndex === i ? getColor(i, item.color) : ''};"
						>
							{item.value}{unit}
						</span>
					</div>
					<div class="h-6 w-full bg-gray-200 dark:bg-gray-700 rounded overflow-hidden">
						<div
							class="h-full rounded transition-all duration-300 ease-out flex items-center justify-end pr-2"
							class:scale-y-110={hoveredIndex === i}
							style="width: {(item.value / computedMaxValue) * 100}%; background-color: {getColor(
								i,
								item.color
							)}; {hoveredIndex === i ? 'filter: brightness(1.1);' : ''}"
						>
							{#if item.value / computedMaxValue > 0.15}
								<span class="text-xs font-medium text-white/90">{item.value}{unit}</span>
							{/if}
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else if type === 'progress'}
		<div class="space-y-4">
			{#each data as item, i}
				<div
					class="group cursor-pointer transition-all duration-300"
					class:opacity-40={hoveredIndex !== null && hoveredIndex !== i}
					onmouseenter={(e) => handleInteraction(e, i)}
					onmousemove={(e) => handleInteraction(e, i)}
					onmouseleave={handleMouseLeave}
					role="img"
					aria-label="{item.label}: {item.value}%"
				>
					<div class="flex justify-between items-center mb-1.5">
						<span
							class="text-sm font-medium text-gray-700 dark:text-gray-300 transition-all duration-300"
							class:text-latte-lavender={hoveredIndex === i}
							class:dark:text-mocha-lavender={hoveredIndex === i}
							class:scale-105={hoveredIndex === i}
						>
							{item.label}
						</span>
						<span
							class="text-sm font-semibold tabular-nums transition-all duration-300"
							class:scale-110={hoveredIndex === i}
							style="color: {hoveredIndex === i ? getColor(i, item.color) : ''};"
						>
							{#if showPercentage}
								{item.value}%
							{:else}
								{item.value}{unit}
							{/if}
						</span>
					</div>
					<div class="h-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
						<div
							class="h-full rounded-full transition-all duration-300 ease-out"
							class:scale-y-125={hoveredIndex === i}
							style="width: {(item.value / (maxValue || 100)) * 100}%; background-color: {getColor(
								i,
								item.color
							)}; {hoveredIndex === i
								? 'filter: brightness(1.15); box-shadow: 0 0 8px rgba(0,0,0,0.2);'
								: ''}"
						></div>
					</div>
				</div>
			{/each}
		</div>
	{:else if type === 'pie'}
		<div class="flex flex-col md:flex-row items-center justify-center gap-8">
			<svg viewBox="0 0 200 200" class="w-48 h-48 md:w-64 md:h-64">
				{#each pieSlices as slice, i}
					<path
						d={describeArc(100, 100, 80, slice.startAngle, slice.endAngle)}
						fill={slice.color}
						class="transition-all duration-300 cursor-pointer"
						class:opacity-50={hoveredIndex !== null && hoveredIndex !== i}
						style={hoveredIndex === i ? 'transform: scale(1.05); transform-origin: center;' : ''}
						onmouseenter={(e) => handleInteraction(e, i)}
						onmousemove={(e) => handleInteraction(e, i)}
						onmouseleave={handleMouseLeave}
						ontouchstart={(e) => handleInteraction(e, i)}
						role="img"
						aria-label="{slice.label}: {slice.value}"
					/>
				{/each}
			</svg>
			<div class="flex flex-col gap-2">
				{#each pieSlices as slice, i}
					<div
						class="flex items-center gap-2 cursor-pointer transition-opacity"
						class:opacity-50={hoveredIndex !== null && hoveredIndex !== i}
						onmouseenter={(e) => handleInteraction(e, i)}
						onmouseleave={handleMouseLeave}
						ontouchstart={(e) => handleInteraction(e, i)}
						role="listitem"
					>
						<div class="w-4 h-4 rounded" style="background-color: {slice.color};"></div>
						<span class="text-sm text-gray-700 dark:text-gray-300"
							>{slice.label}: {slice.value}{unit} ({((slice.value / total) * 100).toFixed(
								1
							)}%)</span
						>
					</div>
				{/each}
			</div>
		</div>
	{:else if type === 'donut'}
		<div class="flex flex-col md:flex-row items-center justify-center gap-8">
			<div class="relative">
				<svg viewBox="0 0 200 200" class="w-48 h-48 md:w-64 md:h-64">
					{#each pieSlices as slice, i}
						<path
							d={describeDonutArc(100, 100, 80, 50, slice.startAngle, slice.endAngle)}
							fill={slice.color}
							class="transition-all duration-300 cursor-pointer"
							class:opacity-50={hoveredIndex !== null && hoveredIndex !== i}
							style={hoveredIndex === i ? 'transform: scale(1.03); transform-origin: center;' : ''}
							onmouseenter={(e) => handleInteraction(e, i)}
							onmousemove={(e) => handleInteraction(e, i)}
							onmouseleave={handleMouseLeave}
							ontouchstart={(e) => handleInteraction(e, i)}
							role="img"
							aria-label="{slice.label}: {slice.value}"
						/>
					{/each}
				</svg>
				<!-- Center text -->
				<div class="absolute inset-0 flex items-center justify-center pointer-events-none">
					<div class="text-center">
						{#if hoveredIndex !== null}
							<div class="text-sm font-medium text-gray-600 dark:text-gray-400">
								{pieSlices[hoveredIndex].label}
							</div>
							<div class="text-2xl font-bold" style="color: {pieSlices[hoveredIndex].color};">
								{pieSlices[hoveredIndex].value}{unit}
							</div>
							<div class="text-xs text-gray-500 dark:text-gray-400">
								{((pieSlices[hoveredIndex].value / total) * 100).toFixed(1)}%
							</div>
						{:else}
							<div class="text-2xl font-bold text-gray-800 dark:text-gray-200">{total}</div>
							<div class="text-xs text-gray-500 dark:text-gray-400">Total</div>
						{/if}
					</div>
				</div>
			</div>
			<div class="flex flex-col gap-2">
				{#each pieSlices as slice, i}
					<div
						class="flex items-center gap-2 cursor-pointer transition-opacity"
						class:opacity-50={hoveredIndex !== null && hoveredIndex !== i}
						onmouseenter={(e) => handleInteraction(e, i)}
						onmouseleave={handleMouseLeave}
						ontouchstart={(e) => handleInteraction(e, i)}
						role="listitem"
					>
						<div class="w-4 h-4 rounded" style="background-color: {slice.color};"></div>
						<span class="text-sm text-gray-700 dark:text-gray-300"
							>{slice.label}: {slice.value}{unit} ({((slice.value / total) * 100).toFixed(
								1
							)}%)</span
						>
					</div>
				{/each}
			</div>
		</div>
	{:else if type === 'line'}
		<svg viewBox="0 0 400 {height}" class="w-full" style="height: {height}px;">
			<!-- Grid lines -->
			{#each [0, 0.25, 0.5, 0.75, 1] as ratio}
				<line
					x1="40"
					y1={height - 40 - ratio * (height - 80)}
					x2="380"
					y2={height - 40 - ratio * (height - 80)}
					stroke="currentColor"
					class="text-gray-200 dark:text-gray-700"
					stroke-width="1"
				/>
				<text
					x="35"
					y={height - 35 - ratio * (height - 80)}
					class="text-xs fill-gray-500"
					text-anchor="end"
				>
					{Math.round(computedMaxValue * ratio)}
				</text>
			{/each}

			<!-- Line -->
			<polyline
				fill="none"
				stroke="#7287fd"
				stroke-width="3"
				stroke-linecap="round"
				stroke-linejoin="round"
				points={data
					.map(
						(d, i) =>
							`${40 + (i * 340) / (data.length - 1)},${
								height - 40 - (d.value / computedMaxValue) * (height - 80)
							}`
					)
					.join(' ')}
			/>

			<!-- Points -->
			{#each data as item, i}
				<circle
					cx={40 + (i * 340) / (data.length - 1)}
					cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
					r="15"
					fill="transparent"
					class="cursor-pointer"
					onmouseenter={(e) => handleInteraction(e, i)}
					onmousemove={(e) => handleInteraction(e, i)}
					onmouseleave={handleMouseLeave}
					ontouchstart={(e) => handleInteraction(e, i)}
					role="img"
					aria-label="{item.label}: {item.value}"
				/>
				<circle
					cx={40 + (i * 340) / (data.length - 1)}
					cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
					r={hoveredIndex === i ? 8 : 5}
					fill="#7287fd"
					class="transition-all duration-200 pointer-events-none"
				/>
				{#if hoveredIndex === i}
					<text
						x={40 + (i * 340) / (data.length - 1)}
						y={height - 40 - (item.value / computedMaxValue) * (height - 80) - 15}
						class="text-xs fill-gray-800 dark:fill-gray-200 font-semibold"
						text-anchor="middle"
					>
						{item.value}
					</text>
				{/if}
				<text
					x={40 + (i * 340) / (data.length - 1)}
					y={height - 20}
					class="text-xs fill-gray-600 dark:fill-gray-400"
					text-anchor="middle"
				>
					{item.label}
				</text>
			{/each}
		</svg>
	{:else if type === 'comparison' && compareData}
		<div class="space-y-2">
			<!-- Legend -->
			<div class="flex justify-center gap-6 mb-4">
				<div class="flex items-center gap-2">
					<div class="w-3 h-3 rounded" style="background-color: #7287fd;"></div>
					<span class="text-sm text-gray-600 dark:text-gray-400">{legend[0]}</span>
				</div>
				<div class="flex items-center gap-2">
					<div class="w-3 h-3 rounded" style="background-color: #cba6f7;"></div>
					<span class="text-sm text-gray-600 dark:text-gray-400">{legend[1]}</span>
				</div>
			</div>

			<svg viewBox="0 0 400 {height}" class="w-full" style="height: {height}px;">
				<!-- Grid lines -->
				{#each [0, 0.25, 0.5, 0.75, 1] as ratio}
					<line
						x1="40"
						y1={height - 40 - ratio * (height - 80)}
						x2="380"
						y2={height - 40 - ratio * (height - 80)}
						stroke="currentColor"
						class="text-gray-200 dark:text-gray-700"
						stroke-width="1"
					/>
					<text
						x="35"
						y={height - 35 - ratio * (height - 80)}
						class="text-xs fill-gray-500"
						text-anchor="end"
					>
						{Math.round(computedMaxValue * ratio)}{unit}
					</text>
				{/each}

				<!-- Line 1 -->
				<polyline
					fill="none"
					stroke="#7287fd"
					stroke-width="3"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="transition-opacity duration-200"
					class:opacity-30={hoveredSeries === 1 && hoveredIndex !== null}
					points={data
						.map(
							(d, i) =>
								`${40 + (i * 340) / (data.length - 1)},${
									height - 40 - (d.value / computedMaxValue) * (height - 80)
								}`
						)
						.join(' ')}
				/>

				<!-- Line 2 -->
				<polyline
					fill="none"
					stroke="#cba6f7"
					stroke-width="3"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="transition-opacity duration-200"
					class:opacity-30={hoveredSeries === 0 && hoveredIndex !== null}
					points={compareData
						.map(
							(d, i) =>
								`${40 + (i * 340) / (compareData.length - 1)},${
									height - 40 - (d.value / computedMaxValue) * (height - 80)
								}`
						)
						.join(' ')}
				/>

				<!-- Points for Line 1 -->
				{#each data as item, i}
					<circle
						cx={40 + (i * 340) / (data.length - 1)}
						cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
						r="15"
						fill="transparent"
						class="cursor-pointer"
						onmouseenter={(e) => handleInteraction(e, i, 0)}
						onmousemove={(e) => handleInteraction(e, i, 0)}
						onmouseleave={handleMouseLeave}
						role="img"
						aria-label="{legend[0]} - {item.label}: {item.value}"
					/>
					<circle
						cx={40 + (i * 340) / (data.length - 1)}
						cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
						r={hoveredIndex === i && hoveredSeries === 0 ? 8 : 5}
						fill="#7287fd"
						class="transition-all duration-200 pointer-events-none"
					/>
				{/each}

				<!-- Points for Line 2 -->
				{#each compareData as item, i}
					<circle
						cx={40 + (i * 340) / (compareData.length - 1)}
						cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
						r="15"
						fill="transparent"
						class="cursor-pointer"
						onmouseenter={(e) => handleInteraction(e, i, 1)}
						onmousemove={(e) => handleInteraction(e, i, 1)}
						onmouseleave={handleMouseLeave}
						role="img"
						aria-label="{legend[1]} - {item.label}: {item.value}"
					/>
					<circle
						cx={40 + (i * 340) / (compareData.length - 1)}
						cy={height - 40 - (item.value / computedMaxValue) * (height - 80)}
						r={hoveredIndex === i && hoveredSeries === 1 ? 8 : 5}
						fill="#cba6f7"
						class="transition-all duration-200 pointer-events-none"
					/>
				{/each}

				<!-- X-axis labels -->
				{#each data as item, i}
					<text
						x={40 + (i * 340) / (data.length - 1)}
						y={height - 20}
						class="text-xs fill-gray-600 dark:fill-gray-400"
						text-anchor="middle"
					>
						{item.label}
					</text>
				{/each}
			</svg>
		</div>
	{/if}
</div>
