import { execFileSync } from "node:child_process";
import { accessSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
	pagefindCli,
	pagefindDirectory,
	pagefindVersion,
} from "./pagefind-config.mjs";

const site = "dist";
execFileSync(
	process.execPath,
	[pagefindCli, "--site", site, "--output-subdir", pagefindDirectory],
	{ stdio: "inherit" },
);

const bundle = join(site, pagefindDirectory);
accessSync(join(bundle, "pagefind.js"));
accessSync(join(bundle, "pagefind-worker.js"));
const entry = JSON.parse(
	readFileSync(join(bundle, "pagefind-entry.json"), "utf8"),
);
if (entry.version !== pagefindVersion) {
	throw new Error(
		`Pagefind emitted ${entry.version} into ${pagefindDirectory}`,
	);
}
