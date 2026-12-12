import { posix as path } from "node:path";
import { defaultTreeAdapter, parseFragment, serialize } from "parse5";

function resolvePostLink(
	href: string,
	sourceFile: string,
	postUrls: ReadonlyMap<string, string>,
): string | undefined {
	if (/^(?:[a-z][a-z\d+.-]*:|\/|#|\?)/i.test(href)) return;

	const suffixStart = href.search(/[?#]/);
	const pathname = suffixStart === -1 ? href : href.slice(0, suffixStart);
	let relativePath: string;
	try {
		relativePath = decodeURIComponent(pathname);
	} catch {
		return;
	}
	if (relativePath.startsWith("/") || relativePath.includes("\\")) return;

	const targetFile = path.join(path.dirname(sourceFile), relativePath);
	const targetUrl = postUrls.get(targetFile);
	if (targetUrl) {
		return targetUrl + (suffixStart === -1 ? "" : href.slice(suffixStart));
	}
}

export function rewritePostLinks(
	html: string,
	sourceFile: string,
	postUrls: ReadonlyMap<string, string>,
): string {
	const fragment = parseFragment(html);
	let changed = false;
	const nodes = [...fragment.childNodes];
	while (nodes.length > 0) {
		const node = nodes.pop();
		if (!node || !defaultTreeAdapter.isElementNode(node)) continue;
		nodes.push(...node.childNodes);
		if (node.tagName !== "a") continue;

		const href = node.attrs.find((attribute) => attribute.name === "href");
		if (!href) continue;

		const resolved = resolvePostLink(href.value, sourceFile, postUrls);
		if (resolved) {
			href.value = resolved;
			changed = true;
		}
	}
	return changed ? serialize(fragment) : html;
}
