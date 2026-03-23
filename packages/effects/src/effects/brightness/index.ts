import type { EffectDefinition } from "../../types";
import { EffectCategory } from "../../categories";
import fragmentShader from "./brightness.frag.glsl";

export const brightnessEffectDefinition: EffectDefinition = {
	type: "brightness",
	name: "Brightness",
	category: EffectCategory.COLOR_TONE,
	keywords: ["brightness", "light", "dark", "brighten", "darken"],
	params: [
		{
			key: "intensity",
			label: "Intensity",
			type: "number",
			default: 0,
			min: -100,
			max: 100,
			step: 1,
		},
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader,
				uniforms: ({ effectParams }) => ({
					u_intensity: (effectParams.intensity as number) / 100,
				}),
			},
		],
	},
};
