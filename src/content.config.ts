import { defineCollection } from "astro:content";
import { glob, type Loader } from "astro/loaders";
import { z } from "astro/zod";

const markdownFiles = ["**/[^_]*.md", "!**/_*/**/*.md"];

type MarkdownCollection<Schema extends z.ZodType> = ReturnType<
	typeof defineCollection<Schema, Loader>
>;
type DefaultText = z.ZodDefault<z.ZodOptional<z.ZodString>>;
type PostsShape = {
	title: z.ZodString;
	published: z.ZodDate;
	updated: z.ZodOptional<z.ZodDate>;
	draft: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
	description: DefaultText;
	image: DefaultText;
	tags: z.ZodDefault<z.ZodOptional<z.ZodArray<z.ZodString>>>;
	category: z.ZodDefault<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
	lang: DefaultText;
};

const postsCollection = defineCollection({
	loader: glob({ base: "./src/content/posts", pattern: markdownFiles }),
	schema: z.object<PostsShape>({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),
	}),
});
const specCollection = defineCollection({
	loader: glob({ base: "./src/content/spec", pattern: markdownFiles }),
	schema: z.object({}),
});
export const collections: {
	posts: MarkdownCollection<z.ZodObject<PostsShape>>;
	spec: MarkdownCollection<z.ZodObject<Record<never, never>>>;
} = {
	posts: postsCollection,
	spec: specCollection,
};
