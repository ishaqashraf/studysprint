import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Stop `next dev` from writing its own AGENTS.md; this repo uses CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
