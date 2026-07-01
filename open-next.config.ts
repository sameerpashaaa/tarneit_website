import { defineCloudflareConfig } from "@opennextjs/cloudflare";

const config = defineCloudflareConfig({
  // Any Cloudflare overrides would go here
});

config.cloudflare = {
  useWorkerdCondition: false,
};

export default config;
