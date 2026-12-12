import { SKIP, visit } from "unist-util-visit";

const alertDeclaration =
	/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*($|\r?\n)/i;

export function remarkGithubAlerts() {
	return (tree) => {
		visit(tree, "blockquote", (quote, index, parent) => {
			if (!parent || index === undefined) return;

			const [paragraph, ...blocks] = quote.children;
			if (paragraph?.type !== "paragraph") return;

			const [first, ...inline] = paragraph.children;
			if (first?.type !== "text") return;
			const declaration = alertDeclaration.exec(first.value);
			if (!declaration) return;
			if (!declaration[2] && inline.length && inline[0].type !== "break") {
				return;
			}

			const text = first.value.slice(declaration[0].length);
			if (text) {
				inline.unshift({ type: "text", value: text });
			} else if (inline[0]?.type === "break") {
				inline.shift();
			}
			if (inline.length) blocks.unshift({ ...paragraph, children: inline });
			parent.children[index] = {
				type: "containerDirective",
				name: declaration[1].toLowerCase(),
				children: blocks,
				position: quote.position,
			};
			return [SKIP, index];
		});
	};
}
