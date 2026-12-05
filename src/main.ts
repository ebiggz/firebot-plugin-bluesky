import firebot, { Plugin } from "@crowbartools/firebot-types";
import { clearLiveStatusOnBlueskyEffectType } from "./effects/clear-live-status-on-bluesky";
import { deletePostOnBlueskyEffectType } from "./effects/delete-post-on-bluesky";
import { likePostOnBlueskyEffectType } from "./effects/like-post-on-bluesky";
import { postToBlueskyEffectType } from "./effects/post-to-bluesky";
import { setLiveStatusOnBlueskyEffectType } from "./effects/set-live-status-on-bluesky";
import { blueskyIntegration } from "./bluesky-integration";
import {
  BLUESKY_EVENT_SOURCE,
  BLUESKY_INTEGRATION_DEFINITION,
} from "./constants";
import { blueskyVariables } from "./variables/bluesky-variables";
import { streamChecker } from "./stream-checker";

type PluginParams = {};

const plugin: Plugin<PluginParams> = {
  manifest: {
    name: "Bluesky",
    description:
      "Enables posting to Bluesky and adds events for follows, likes, replies, and reposts.\n\nOnce installed, head to the Integrations tab in Firebot settings to configure your Bluesky account.",
    icon: {
      type: "custom",
      url: "https://upload.wikimedia.org/wikipedia/commons/7/7a/Bluesky_Logo.svg",
      backgroundColor: "#151D28",
    },
    version: "3.0.0",
    author: "ebiggz",
    repo: "https://github.com/ebiggz/firebot-plugin-bluesky",
    tags: ["social", "bluesky", "integration"],
  },
  parametersSchema: [],
  registers: {
    integrations: [
      {
        definition: BLUESKY_INTEGRATION_DEFINITION,
        integration: blueskyIntegration,
      },
    ],
    effects: [
      clearLiveStatusOnBlueskyEffectType,
      deletePostOnBlueskyEffectType,
      likePostOnBlueskyEffectType,
      postToBlueskyEffectType,
      setLiveStatusOnBlueskyEffectType,
    ],
    variables: blueskyVariables,
    eventSources: [BLUESKY_EVENT_SOURCE],
  },
  onLoad: (context) => {
    firebot.logger.info("Bluesky plugin loaded.");

    streamChecker.startChecking();
  },
  onUnload: (context) => {
    try {
      streamChecker.removeAllListeners();
      if (blueskyIntegration?.isAutomaticallySyncingLiveStatus) {
        blueskyIntegration?.clearLiveStatus();
      }
    } catch (error) {
      // Ignore
    }
  },
};

export default plugin;
