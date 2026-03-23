/** Declare .glsl files as importable string modules */
declare module "*.glsl" {
	const content: string;
	export default content;
}
