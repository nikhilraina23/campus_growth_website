import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

function findEnvFileUpwards(filename: string, startDir: string): string | null {
  let currentDir = path.resolve(startDir);
  for (let i = 0; i < 5; i += 1) {
    const candidate = path.join(currentDir, filename);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
    const parentDir = path.dirname(currentDir);
    if (parentDir === currentDir) {
      break;
    }
    currentDir = parentDir;
  }
  return null;
}

/**
 * Loads local `.env` (workspace) and `.env.local` (Neon CLI output at repo root)
 * without overwriting environment variables already injected by the host/runtime.
 */
export function loadEnv(): void {
  const localEnv =
    findEnvFileUpwards('.env.local', process.cwd()) ||
    findEnvFileUpwards('.env.local', __dirname);
  if (localEnv) {
    dotenv.config({ path: localEnv });
  }

  const workspaceEnv = findEnvFileUpwards('.env', process.cwd());
  if (workspaceEnv) {
    dotenv.config({ path: workspaceEnv });
  }
}

loadEnv();
