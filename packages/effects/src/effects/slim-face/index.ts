import type { EffectDefinition } from "../../types";
import { EffectCategory } from "../../categories";
import fragmentShader from "./slim-face.frag.glsl";

/** Slim face — pinch warp along jawline for face slimming */
export const slimFaceEffectDefinition: EffectDefinition = {
	type: "slim-face",
	name: "Slim Face",
	category: EffectCategory.BEAUTY,
	keywords: ["slim", "face", "thin", "jawline", "beauty", "reshape"],
	params: [
		{ key: "intensity", label: "Intensity", type: "number", default: 20, min: 0, max: 100, step: 1 },
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader,
				uniforms: ({ effectParams, context }) => ({
					u_intensity: (effectParams.intensity as number) / 100,
					// Default jaw center if no face detection
					u_jawCenter: context?.jawPoints?.slice(0, 2) ?? [0.5, 0.6],
				}),
			},
		],
	},
};
