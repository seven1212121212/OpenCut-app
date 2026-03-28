// Types
export type {
	Effect,
	EffectParamType,
	EffectParamValues,
	EffectParamDefinition,
	NumberEffectParamDefinition,
	WebGLEffectPass,
	WebGLEffectRenderer,
	EffectRenderer,
	EffectDefinition,
	EffectContext,
} from "./types";

// Utilities
export { hexToRgb } from "./utils/color";

// Registry
export {
	registerEffect,
	hasEffect,
	getEffect,
	getAllEffects,
	clearEffects,
} from "./registry";

// Categories
export {
	EffectCategory,
	EFFECT_CATEGORY_META,
	type EffectCategoryMeta,
} from "./categories";

// Presets
export {
	type EffectPreset,
	type EffectPresetEntry,
	type PresetCategory,
	registerPreset,
	getPreset,
	hasPreset,
	getAllPresets,
	getPresetsByCategory,
	clearPresets,
	registerAllPresets,
	getAllBundledPresets,
} from "./presets";

// Effect definitions — Artistic
export { blurEffectDefinition } from "./effects/blur";
export { vignetteEffectDefinition } from "./effects/vignette";
export { filmGrainEffectDefinition } from "./effects/film-grain";
export { sharpenEffectDefinition } from "./effects/sharpen";
export { pixelateEffectDefinition } from "./effects/pixelate";
export { chromaticAberrationEffectDefinition } from "./effects/chromatic-aberration";
export { glitchEffectDefinition } from "./effects/glitch";
export { neonGlowEffectDefinition } from "./effects/neon-glow";
export { sketchEffectDefinition } from "./effects/sketch";
export { oilPaintEffectDefinition } from "./effects/oil-paint";

// Effect definitions — Beauty
export { skinSmoothEffectDefinition } from "./effects/skin-smooth";
export { faceBrightenEffectDefinition } from "./effects/face-brighten";
export { eyeEnhanceEffectDefinition } from "./effects/eye-enhance";
export { teethWhitenEffectDefinition } from "./effects/teeth-whiten";
export { blushEffectDefinition } from "./effects/blush";
export { slimFaceEffectDefinition } from "./effects/slim-face";

// Effect definitions — Color & Tone
export { brightnessEffectDefinition } from "./effects/brightness";
export { contrastEffectDefinition } from "./effects/contrast";
export { saturationEffectDefinition } from "./effects/saturation";
export { hueShiftEffectDefinition } from "./effects/hue-shift";
export { temperatureEffectDefinition } from "./effects/temperature";
export { exposureEffectDefinition } from "./effects/exposure";
export { gammaEffectDefinition } from "./effects/gamma";
export { colorBalanceEffectDefinition } from "./effects/color-balance";

// Shared shaders
import _vertexShader from "./shaders/effect.vert.glsl";
/** Shared vertex shader source for all effects (fullscreen quad) */
export const vertexShader: string = _vertexShader;

// --- Convenience helpers ---

import { blurEffectDefinition } from "./effects/blur";
import { chromaticAberrationEffectDefinition } from "./effects/chromatic-aberration";
import { filmGrainEffectDefinition } from "./effects/film-grain";
import { glitchEffectDefinition } from "./effects/glitch";
import { neonGlowEffectDefinition } from "./effects/neon-glow";
import { oilPaintEffectDefinition } from "./effects/oil-paint";
import { pixelateEffectDefinition } from "./effects/pixelate";
import { sharpenEffectDefinition } from "./effects/sharpen";
import { sketchEffectDefinition } from "./effects/sketch";
import { vignetteEffectDefinition } from "./effects/vignette";
import { skinSmoothEffectDefinition } from "./effects/skin-smooth";
import { faceBrightenEffectDefinition } from "./effects/face-brighten";
import { eyeEnhanceEffectDefinition } from "./effects/eye-enhance";
import { teethWhitenEffectDefinition } from "./effects/teeth-whiten";
import { blushEffectDefinition } from "./effects/blush";
import { slimFaceEffectDefinition } from "./effects/slim-face";
import { brightnessEffectDefinition } from "./effects/brightness";
import { colorBalanceEffectDefinition } from "./effects/color-balance";
import { contrastEffectDefinition } from "./effects/contrast";
import { exposureEffectDefinition } from "./effects/exposure";
import { gammaEffectDefinition } from "./effects/gamma";
import { hueShiftEffectDefinition } from "./effects/hue-shift";
import { saturationEffectDefinition } from "./effects/saturation";
import { temperatureEffectDefinition } from "./effects/temperature";
import { hasEffect, registerEffect } from "./registry";
import type { EffectDefinition } from "./types";

/** All bundled effect definitions */
const allEffectDefinitions: EffectDefinition[] = [
	// Artistic
	blurEffectDefinition,
	vignetteEffectDefinition,
	filmGrainEffectDefinition,
	sharpenEffectDefinition,
	pixelateEffectDefinition,
	chromaticAberrationEffectDefinition,
	glitchEffectDefinition,
	neonGlowEffectDefinition,
	sketchEffectDefinition,
	oilPaintEffectDefinition,
	// Beauty
	skinSmoothEffectDefinition,
	faceBrightenEffectDefinition,
	eyeEnhanceEffectDefinition,
	teethWhitenEffectDefinition,
	blushEffectDefinition,
	slimFaceEffectDefinition,
	// Color & Tone
	brightnessEffectDefinition,
	contrastEffectDefinition,
	saturationEffectDefinition,
	hueShiftEffectDefinition,
	temperatureEffectDefinition,
	exposureEffectDefinition,
	gammaEffectDefinition,
	colorBalanceEffectDefinition,
];

/** Register all bundled effects (skips already-registered) */
export function registerAllEffects(): void {
	for (const definition of allEffectDefinitions) {
		if (hasEffect({ effectType: definition.type })) {
			continue;
		}
		registerEffect({ definition });
	}
}

/** Get all bundled effect definitions without registering */
export function getAllEffectDefinitions(): EffectDefinition[] {
	return [...allEffectDefinitions];
}
