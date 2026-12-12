import { render } from "astro:content";
import rss from "@astrojs/rss";
import { getPostUrls, getSortedPosts } from "@utils/content-utils";
import { rewritePostLinks } from "@utils/post-links";
import { sanitizeRssContent } from "@utils/rss-content";
import { getPostUrlBySlug, url } from "@utils/url-utils";
import type { APIContext } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { siteConfig } from "@/config";

export async function GET(context: APIContext): Promise<Response> {
	const blog = await getSortedPosts();
	const postUrls = getPostUrls(blog);
	const site = new URL(url("/"), context.site ?? context.url);
	const container = await AstroContainer.create();

	return rss({
		title: siteConfig.title,
		description: siteConfig.subtitle || "No description",
		site,
		items: await Promise.all(
			blog.map(async (post) => {
				const link = getPostUrlBySlug(post.id);
				const postUrl = new URL(link, site);
				const { Content } = await render(post);
				const html = await container.renderToString(Content, {
					request: new Request(postUrl),
				});
				const linked = post.filePath
					? rewritePostLinks(html, post.filePath, postUrls)
					: html;
				return {
					title: post.data.title,
					pubDate: post.data.published,
					description: post.data.description || "",
					link,
					content: sanitizeRssContent(linked, postUrl),
				};
			}),
		),
		customData: `<language>${siteConfig.lang}</language>`,
	});
}
