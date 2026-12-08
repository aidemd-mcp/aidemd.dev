// Bring this project's AIDE files up to the globally installed @aidemd-mcp/aidemd-mcp.
//
// Runs the same path as an AIDE upgrade, without an agent: it starts the installed `aidemd-mcp`
// server over MCP stdio, asks `aide_upgrade` for its summary, applies every drifted
// package-owned category, and checks that nothing is left behind. `mcp`, `brain` and `ide`
// are never applied here: they change the user's own config and need a person's yes, so they
// are only reported. Used by .github/workflows/sync-aide.yml; also runs locally.
//
//   node scripts/syncAide/run.mjs
//
// Exit 0: in sync (whether or not anything changed). Exit 1: a call failed or drift remains.

import { spawn } from "node:child_process";
import { appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const PROJECT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const NEEDS_A_PERSON = new Set(["mcp", "brain", "ide"]);
const IS_WIN = process.platform === "win32";

/** A minimal MCP stdio client: newline-delimited JSON-RPC to the `aidemd-mcp` server. */
function startServer() {
	const child = spawn(IS_WIN ? "aidemd-mcp.cmd" : "aidemd-mcp", [], { cwd: PROJECT, shell: IS_WIN, stdio: ["pipe", "pipe", "inherit"] });
	const pending = new Map();
	let nextId = 1;
	let buffer = "";
	child.stdout.on("data", (chunk) => {
		buffer += chunk;
		let nl;
		while ((nl = buffer.indexOf("\n")) !== -1) {
			const line = buffer.slice(0, nl).trim();
			buffer = buffer.slice(nl + 1);
			if (!line) continue;
			let msg;
			try {
				msg = JSON.parse(line);
			} catch {
				continue;
			}
			const wait = pending.get(msg.id);
			if (!wait) continue;
			pending.delete(msg.id);
			if (msg.error) wait.reject(new Error(`${msg.error.code}: ${msg.error.message}`));
			else wait.resolve(msg.result);
		}
	});
	child.on("close", () => {
		for (const { reject } of pending.values()) reject(new Error("aidemd-mcp exited"));
		pending.clear();
	});
	const send = (msg) => child.stdin.write(JSON.stringify(msg) + "\n");
	const request = (method, params, timeout = 120_000) =>
		new Promise((res, reject) => {
			const id = nextId++;
			const timer = setTimeout(() => {
				pending.delete(id);
				reject(new Error(`${method} timed out`));
			}, timeout);
			pending.set(id, {
				resolve: (v) => (clearTimeout(timer), res(v)),
				reject: (e) => (clearTimeout(timer), reject(e)),
			});
			send({ jsonrpc: "2.0", id, method, params });
		});
	return {
		async init() {
			await request("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "aidemd-dev-sync", version: "1.0.0" } });
			send({ jsonrpc: "2.0", method: "notifications/initialized", params: {} });
		},
		async call(name, args = {}) {
			const result = await request("tools/call", { name, arguments: args });
			const text = (result.content ?? []).map((c) => c.text ?? "").join("\n");
			if (result.isError) throw new Error(`${name} failed: ${text.slice(0, 500)}`);
			return text;
		},
		stop() {
			child.stdin.end();
			child.kill();
		},
	};
}

const drifted = (category) => category.files.filter((f) => f.status === "differs" || f.status === "missing" || f.status === "retired");
const readJsonField = (text, field) => {
	try {
		return JSON.parse(text)[field];
	} catch {
		return undefined;
	}
};

const lines = [];
const report = (line) => {
	lines.push(line);
	console.log(line);
};

const server = startServer();
let failed = false;
try {
	await server.init();

	const info = await server.call("aide_info");
	const version = readJsonField(info, "serverVersion") ?? "unknown";
	report(`aidemd-mcp ${version}`);

	const before = JSON.parse(await server.call("aide_upgrade"));
	const toApply = before.categories.filter((c) => !NEEDS_A_PERSON.has(c.category) && drifted(c).length > 0);
	const forAPerson = before.categories.filter((c) => NEEDS_A_PERSON.has(c.category) && drifted(c).length > 0);

	for (const category of toApply) {
		const text = await server.call("aide_upgrade", { category: category.category });
		const summary = JSON.parse(text).categories?.find((c) => c.category === category.category)?.summary;
		report(summary ? `applied ${category.category}: ${summary.created} created, ${summary.updated} updated` : `applied ${category.category}`);
	}
	if (toApply.length === 0) report("nothing to apply: already in sync");

	const after = JSON.parse(await server.call("aide_upgrade"));
	const left = after.categories.filter((c) => !NEEDS_A_PERSON.has(c.category) && drifted(c).length > 0);
	for (const category of left) {
		failed = true;
		report(`STILL BEHIND ${category.category}: ${drifted(category).map((f) => f.name).join(", ")}`);
	}

	for (const category of forAPerson) report(`needs a person (not applied): ${category.category}, ${drifted(category).length} file(s) behind`);
	const brainMigration = readJsonField(await server.call("aide_info"), "brainMigration");
	if (brainMigration) report(`brainMigration (ask /aide here to run the brain config): ${JSON.stringify(brainMigration)}`);
} catch (error) {
	failed = true;
	report(`ERROR ${error instanceof Error ? error.message : String(error)}`);
} finally {
	server.stop();
}

if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### AIDE sync\n\n${lines.map((l) => `- ${l}`).join("\n")}\n`);
process.exit(failed ? 1 : 0);
