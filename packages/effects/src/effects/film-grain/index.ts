import type { EffectDefinition } from "../../types";
import { EffectCategory } from "../../categories";
import fragmentShader from "./film-grain.frag.glsl";

export const filmGrainEffectDefinition: EffectDefinition = {
	type: "film-grain",
	name: "Film Grain",
	category: EffectCategory.ARTISTIC,
	keywords: ["grain", "film", "noise", "analog", "texture", "vintage"],
	params: [
		{ key: "intensity", label: "Intensity", type: "number", default: 30, min: 0, max: 100, step: 1 },
		{ key: "size", label: "Grain Size", type: "number", default: 2, min: 1, max: 10, step: 1 },
		{ key: "animated", label: "Animated", type: "boolean", default: true },
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader,
				uniforms: ({ effectParams, time }) => ({
					u_intensity: (effectParams.intensity as number) / 400,
					u_grainSize: effectParams.size as number,
					u_time: effectParams.animated ? (time ?? 0) : 0,
				}),
			},
		],
	},
};
