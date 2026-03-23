/** Convert hex color string (#RRGGBB) to normalized RGB array [0..1, 0..1, 0..1] */
export function hexToRgb(hex: string): [number, number, number] {
	const hexString = hex.replace("#", "");
	return [
		Number.parseInt(hexString.slice(0, 2), 16) / 255,
		Number.parseInt(hexString.slice(2, 4), 16) / 255,
		Number.parseInt(hexString.slice(4, 6), 16) / 255,
	];
}
