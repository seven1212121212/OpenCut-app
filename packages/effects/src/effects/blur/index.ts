import type { EffectDefinition } from "../../types";
import { EffectCategory } from "../../categories";
import blurFragmentShader from "./blur.frag.glsl";

/** Parse and validate intensity parameter, guarding against NaN and clamping to valid range */
const parseIntensity = (rawIntensity: unknown): number => {
	const parsedIntensity =
		typeof rawIntensity === "number"
			? rawIntensity
			: Number.parseFloat(String(rawIntensity));
	if (!Number.isFinite(parsedIntensity)) {
		return 0;
	}
	return Math.min(Math.max(parsedIntensity, 0), 100);
};

/** Gaussian blur — 2-pass (horizontal + vertical) for smooth, artifact-free results */
export const blurEffectDefinition: EffectDefinition = {
	type: "blur",
	name: "Blur",
	category: EffectCategory.ARTISTIC,
	keywords: ["blur", "soft", "defocus"],
	params: [
		{
			key: "intensity",
			label: "Intensity",
			type: "number",
			default: 15,
			min: 0,
			max: 100,
			step: 1,
		},
	],
	renderer: {
		type: "webgl",
		passes: [
			{
				fragmentShader: blurFragmentShader,
				uniforms: ({ effectParams, width }) => {
					const intensity = parseIntensity(effectParams.intensity);
					return {
						u_sigma: Math.max((intensity / 5) * (width / 1920), 0.001),
						u_direction: [1, 0],
					};
				},
			},
			{
				fragmentShader: blurFragmentShader,
				uniforms: ({ effectParams, height }) => {
					const intensity = parseIntensity(effectParams.intensity);
					return {
						u_sigma: Math.max((intensity / 5) * (height / 1080), 0.001),
						u_direction: [0, 1],
					};
				},
			},
		],
	},
};
