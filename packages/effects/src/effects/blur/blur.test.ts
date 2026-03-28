import { describe, test, expect } from "bun:test";
import { blurEffectDefinition } from "./index";
import { EffectCategory } from "../../categories";

describe("Blur Effect Definition", () => {
	test("has correct type and name", () => {
		expect(blurEffectDefinition.type).toBe("blur");
		expect(blurEffectDefinition.name).toBe("Blur");
	});

	test("is categorized as artistic", () => {
		expect(blurEffectDefinition.category).toBe(EffectCategory.ARTISTIC);
	});

	test("has searchable keywords", () => {
		expect(blurEffectDefinition.keywords).toContain("blur");
		expect(blurEffectDefinition.keywords).toContain("soft");
	});

	test("has intensity param with correct defaults", () => {
		const param = blurEffectDefinition.params[0];
		expect(param.key).toBe("intensity");
		expect(param.type).toBe("number");
		if (param.type === "number") {
			expect(param.default).toBe(15);
			expect(param.min).toBe(0);
			expect(param.max).toBe(100);
			expect(param.step).toBe(1);
		}
	});

	test("renderer has 2 passes (horizontal + vertical)", () => {
		expect(blurEffectDefinition.renderer.type).toBe("webgl");
		expect(blurEffectDefinition.renderer.passes).toHaveLength(2);
	});

	test("pass 1 uniforms produce horizontal direction", () => {
		const pass1 = blurEffectDefinition.renderer.passes[0];
		const uniforms = pass1.uniforms({
			effectParams: { intensity: 50 },
			width: 1920,
			height: 1080,
		});
		expect(uniforms.u_direction).toEqual([1, 0]);
		expect(uniforms.u_sigma).toBeGreaterThan(0);
	});

	test("pass 2 uniforms produce vertical direction", () => {
		const pass2 = blurEffectDefinition.renderer.passes[1];
		const uniforms = pass2.uniforms({
			effectParams: { intensity: 50 },
			width: 1920,
			height: 1080,
		});
		expect(uniforms.u_direction).toEqual([0, 1]);
		expect(uniforms.u_sigma).toBeGreaterThan(0);
	});

	test("sigma is never zero even at intensity 0", () => {
		const pass1 = blurEffectDefinition.renderer.passes[0];
		const uniforms = pass1.uniforms({
			effectParams: { intensity: 0 },
			width: 1920,
			height: 1080,
		});
		expect(uniforms.u_sigma).toBe(0.001);
	});

	test("sigma scales with resolution", () => {
		const pass1 = blurEffectDefinition.renderer.passes[0];
		const at1920 = pass1.uniforms({
			effectParams: { intensity: 50 },
			width: 1920,
			height: 1080,
		});
		const at3840 = pass1.uniforms({
			effectParams: { intensity: 50 },
			width: 3840,
			height: 2160,
		});
		expect(at3840.u_sigma).toBeGreaterThan(at1920.u_sigma as number);
	});
});
