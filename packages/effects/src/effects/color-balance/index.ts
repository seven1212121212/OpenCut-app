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
		{ key: "shadowsRed", label: "Shadows Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "shadowsGreen", label: "Shadows Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "shadowsBlue", label: "Shadows Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midtonesRed", label: "Midtones Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midtonesGreen", label: "Midtones Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "midtonesBlue", label: "Midtones Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsRed", label: "Highlights Red", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsGreen", label: "Highlights Green", type: "number", default: 0, min: -100, max: 100, step: 1 },
		{ key: "highlightsBlue", label: "Highlights Blue", type: "number", default: 0, min: -100, max: 100, step: 1 },
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader,
				uniforms: ({ effectParams }) => ({
					u_shadows: [
						(effectParams.shadowsRed as number) / 200,
						(effectParams.shadowsGreen as number) / 200,
						(effectParams.shadowsBlue as number) / 200,
					],
					u_midtones: [
						(effectParams.midtonesRed as number) / 200,
						(effectParams.midtonesGreen as number) / 200,
						(effectParams.midtonesBlue as number) / 200,
					],
					u_highlights: [
						(effectParams.highlightsRed as number) / 200,
						(effectParams.highlightsGreen as number) / 200,
						(effectParams.highlightsBlue as number) / 200,
					],
				}),
			},
		],
	},
};
