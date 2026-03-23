import type { EffectDefinition } from "../../types";
import { EffectCategory } from "../../categories";
import fragmentShader from "./color-balance.frag.glsl";

/** 3-way color grading: shadows, midtones, highlights */
export const colorBalanceEffectDefinition: EffectDefinition = {
	type: "color-balance",
	name: "Color Balance",
	category: EffectCategory.COLOR_TONE,
	keywords: ["color balance", "grading", "shadows", "highlights", "midtones"],
	params: [
		{ key: "shadowsR", label: "Shadows Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "shadowsG", label: "Shadows Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "shadowsB", label: "Shadows Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midsR", label: "Midtones Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midsG", label: "Midtones Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midsB", label: "Midtones Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsR", label: "Highlights Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsG", label: "Highlights Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsB", label: "Highlights Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader,
				uniforms: ({ effectParams }) => ({
					u_shadows: [
						(effectParams.shadowsR as number) / 200,
						(effectParams.shadowsG as number) / 200,
						(effectParams.shadowsB as number) / 200,
					],
					u_midtones: [
						(effectParams.midsR as number) / 200,
						(effectParams.midsG as number) / 200,
						(effectParams.midsB as number) / 200,
					],
					u_highlights: [
						(effectParams.highlightsR as number) / 200,
						(effectParams.highlightsG as number) / 200,
						(effectParams.highlightsB as number) / 200,
					],
				}),
			},
		],
	},
};
