import { createClient } from "@insforge/sdk";
import fs from "fs";
import path from "path";

const baseUrl = process.env.INSFORGE_URL ?? "";
const anonKey = process.env.INSFORGE_ANON_KEY ?? "";

function getProjectApiKey(): string | undefined {
  try {
    const configPath = path.join(process.cwd(), ".insforge", "project.json");
    const raw = fs.readFileSync(configPath, "utf-8");
    return JSON.parse(raw).api_key as string;
  } catch {
    return process.env.INSFORGE_API_KEY;
  }
}

export function createInsforgeClient(accessToken?: string) {
  return createClient({
    baseUrl,
    anonKey,
    ...(accessToken ? { edgeFunctionToken: accessToken } : {}),
  });
}

/** Admin client for server-side writes that bypass user RLS (e.g. likes). */
export function createAdminClient() {
  const apiKey = getProjectApiKey();
  return createClient({
    baseUrl,
    anonKey: apiKey ?? anonKey,
    ...(apiKey ? { edgeFunctionToken: apiKey } : {}),
  });
}

export function getAccessToken(req: {
  headers: Record<string, string | string[] | undefined>;
}): string | undefined {
  const auth = req.headers.authorization;
  if (typeof auth === "string" && auth.startsWith("Bearer ")) {
    return auth.slice(7);
  }
  return undefined;
}
