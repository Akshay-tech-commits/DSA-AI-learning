import { createClient } from "@insforge/sdk";

const baseUrl = import.meta.env.VITE_INSFORGE_URL;
const anonKey = import.meta.env.VITE_INSFORGE_ANON_KEY;

if (!baseUrl || !anonKey) {
  console.warn(
    "[InsForge] Missing VITE_INSFORGE_URL or VITE_INSFORGE_ANON_KEY. Run: npx @insforge/cli link"
  );
}

export const insforge = createClient({
  baseUrl: baseUrl ?? "",
  anonKey: anonKey ?? "",
});
