/** Convert hex color string (#RRGGBB) to normalized RGB array [0..1, 0..1, 0..1] */
export function hexToRgb(hex: string): number[] {
	const h = hex.replace("#", "");
	return [
		Number.parseInt(h.substring(0, 2), 16) / 255,
		Number.parseInt(h.substring(2, 4), 16) / 255,
		Number.parseInt(h.substring(4, 6), 16) / 255,
	];
}
