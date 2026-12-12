import { EXIT, visit } from "unist-util-visit";

export function rehypeTrackMath() {
	return (tree, file) => {
		const frontmatter = file.data.astro.frontmatter;
		frontmatter.hasMath = false;
		visit(tree, "element", (node) => {
			const classes = node.properties.className;
			if (Array.isArray(classes) && classes.includes("katex")) {
				frontmatter.hasMath = true;
				return EXIT;
			}
		});
	};
}
