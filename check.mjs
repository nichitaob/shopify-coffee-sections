// Runs Shopify's Theme Check on ./theme and prints the offenses (same checks as `shopify theme check`).
import { fileURLToPath } from "node:url";

import { check } from "@shopify/theme-check-node";

const offenses = await check(fileURLToPath(new URL("./theme", import.meta.url)));
for (const o of offenses) console.log(`${["error", "warning", "info"][o.severity] ?? o.severity}  ${o.uri.split("/theme/")[1]}:${o.start.line + 1}  ${o.check}: ${o.message}`);
console.log(`${offenses.length} offense(s)`);
process.exitCode = offenses.some((o) => o.severity === 0) ? 1 : 0;
