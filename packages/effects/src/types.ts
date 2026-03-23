import type { EffectCategory } from "./categories";

/** Runtime effect instance attached to a timeline element */
export interface Effect {
	id: string;
	type: string;
	params: EffectParamValues;
	enabled: boolean;
}

export type EffectParamType = "number" | "boolean" | "select" | "color";

export type EffectParamValues = Record<string, number | string | boolean>;

interface BaseEffectParamDefinition {
	key: string;
	label: string;
}

export interface NumberEffectParamDefinition extends BaseEffectParamDefinition {
	type: "number";
	default: number;
	min: number;
	max: number;
	step: number;
}

interface BooleanEffectParamDefinition extends BaseEffectParamDefinition {
	type: "boolean";
	default: boolean;
}

interface SelectEffectParamDefinition extends BaseEffectParamDefinition {
	type: "select";
	default: string;
	options: Array<{ value: string; label: string }>;
}

interface ColorEffectParamDefinition extends BaseEffectParamDefinition {
	type: "color";
	default: string;
}

export type EffectParamDefinition =
	| NumberEffectParamDefinition
	| BooleanEffectParamDefinition
	| SelectEffectParamDefinition
	| ColorEffectParamDefinition;

/**
 * Context data for face-aware beauty effects.
 * Provided by the renderer when a beauty effect is active.
 * The effects package defines the shape; the web app populates it via MediaPipe.
 */
export interface EffectContext {
	/** Face region mask as a flat array (0 = outside, 1 = face) */
	faceMask?: number[];
	/** Eye region mask */
	eyeMask?: number[];
	/** Mouth region mask */
	mouthMask?: number[];
	/** Left cheek center position [x, y] normalized 0..1 */
	cheekLeft?: number[];
	/** Right cheek center position [x, y] normalized 0..1 */
	cheekRight?: number[];
	/** Cheek radius normalized 0..1 */
	cheekRadius?: number;
	/** Jawline control points [x1,y1, x2,y2, ...] normalized 0..1 */
	jawPoints?: number[];
	/** Whether a face was detected in the current frame */
	faceDetected?: boolean;
}

/** Single rendering pass — fragment shader + uniforms factory */
export interface WebGLEffectPass {
	fragmentShader: string;
	uniforms(params: {
		effectParams: EffectParamValues;
		width: number;
		height: number;
		/** Current playback time in seconds — for animated effects (film grain, glitch) */
		time?: number;
		/** Face landmark data for beauty effects — populated by renderer */
		context?: EffectContext;
	}): Record<string, number | number[]>;
}

export interface WebGLEffectRenderer {
	type: "webgl";
	passes: WebGLEffectPass[];
}

export type EffectRenderer = WebGLEffectRenderer;

/** Template for registering a new effect type */
export interface EffectDefinition {
	type: string;
	name: string;
	category?: EffectCategory;
	keywords: string[];
	params: EffectParamDefinition[];
	renderer: EffectRenderer;
}
