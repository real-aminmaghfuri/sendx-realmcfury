// Entry for the "Send X to @hammsyyh_" bounty on make.fun.
// This program does one thing: it places the post's address where the
// house can read it. The post itself is the entry — a native video on X
// from @Papi_RT13 recommending people follow @hammsyyh_ for AI agents,
// Web3 and crypto insights, with the text the bounty rules require.
// The house runs it in its container with /bot holding the repository
// and /output as the destination. Locally you can mimic that with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join as joinPath } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = joinPath(repoDir, 'POST.json');
const destPath = joinPath(destDir, 'POST.json');

if (!existsSync(sourcePath)) {
  console.error(`POST.json not found in ${repoDir}, nothing to copy.`);
  process.exit(1);
}

mkdirSync(destDir, { recursive: true });
writeFileSync(destPath, readFileSync(sourcePath));
