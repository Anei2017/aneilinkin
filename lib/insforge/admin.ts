import { createAdminClient } from "@insforge/sdk";

export function createInsForgeAdminClient() {
  const apiKey = process.env.INSFORGE_API_KEY;

  if (!apiKey) {
    throw new Error("INSFORGE_API_KEY is required for admin operations.");
  }

  return createAdminClient({
    baseUrl: process.env.NEXT_PUBLIC_INSFORGE_URL,
    apiKey,
  });
}
