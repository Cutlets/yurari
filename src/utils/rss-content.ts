import { defaultTreeAdapter, parseFragment, serialize } from "parse5";
import sanitizeHtml from "sanitize-html";

const decorationClasses = new Set(["anchor", "gc-description", "gc-infobar"]);
const mathTags = [
	"math",
	"semantics",
	"mi",
	"mn",
	"mo",
	"ms",
	"mtext",
	"mspace",
	"mrow",
	"mfrac",
	"msqrt",
	"mroot",
	"msub",
	"msup",
	"msubsup",
	"munder",
	"mover",
	"munderover",
	"mtable",
	"mtr",
	"mtd",
	"mpadded",
	"mstyle",
	"mphantom",
	"menclose",
];

function removeDecorations(html: string): string {
	const fragment = parseFragment(html);
	const nodes = [...fragment.childNodes];
	while (nodes.length) {
		const node = nodes.pop();
		if (!node || !defaultTreeAdapter.isElementNode(node)) continue;

		const classes = node.attrs.find(({ name }) => name === "class")?.value;
		if (
			classes?.split(/\s+/).some((name) => decorationClasses.has(name)) ||
			node.attrs.some(
				({ name, value }) =>
					name === "data-pagefind-ignore" ||
					(name === "aria-hidden" && value === "true"),
			)
		) {
			defaultTreeAdapter.detachNode(node);
		} else {
			nodes.push(...node.childNodes);
		}
	}
	return serialize(fragment);
}

export function sanitizeRssContent(html: string, postUrl: URL): string {
	const content = sanitizeHtml(removeDecorations(html), {
		allowedTags: [
			...sanitizeHtml.defaults.allowedTags,
			"img",
			"details",
			"summary",
			...mathTags,
		],
		allowedAttributes: {
			a: ["href", "title"],
			img: ["src", "alt", "title", "width", "height"],
			math: ["display"],
		},
		nonTextTags: [
			"script",
			"style",
			"textarea",
			"option",
			"button",
			"iframe",
			"svg",
			"annotation",
		],
		transformTags: {
			"*": (tagName, attribs) => {
				const urlAttribute =
					tagName === "a" ? "href" : tagName === "img" ? "src" : undefined;
				if (urlAttribute && attribs[urlAttribute]) {
					try {
						attribs[urlAttribute] = new URL(
							attribs[urlAttribute],
							postUrl,
						).href;
					} catch {
						delete attribs[urlAttribute];
					}
				}
				return { tagName, attribs };
			},
		},
	});

	return content.replace(
		// biome-ignore lint/suspicious/noControlCharactersInRegex: https://www.w3.org/TR/xml/#charsets
		/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]/g,
		"",
	);
}
