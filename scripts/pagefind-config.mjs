import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const manifest = new URL("../package.json", import.meta.resolve("pagefind"));
const { version, bin } = JSON.parse(readFileSync(manifest, "utf8"));

export const pagefindVersion = version;
export const pagefindDirectory = `pagefind-${version}`;
export const pagefindCli = fileURLToPath(
	new URL(typeof bin === "string" ? bin : bin.pagefind, manifest),
);
