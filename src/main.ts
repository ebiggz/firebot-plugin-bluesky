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
      url: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjUzMCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogPHBhdGggZD0ibTEzNS43MiA0NC4wM2M2Ni40OTYgNDkuOTIxIDEzOC4wMiAxNTEuMTQgMTY0LjI4IDIwNS40NiAyNi4yNjItNTQuMzE2IDk3Ljc4Mi0xNTUuNTQgMTY0LjI4LTIwNS40NiA0Ny45OC0zNi4wMjEgMTI1LjcyLTYzLjg5MiAxMjUuNzIgMjQuNzk1IDAgMTcuNzEyLTEwLjE1NSAxNDguNzktMTYuMTExIDE3MC4wNy0yMC43MDMgNzMuOTg0LTk2LjE0NCA5Mi44NTQtMTYzLjI1IDgxLjQzMyAxMTcuMyAxOS45NjQgMTQ3LjE0IDg2LjA5MiA4Mi42OTcgMTUyLjIyLTEyMi4zOSAxMjUuNTktMTc1LjkxLTMxLjUxMS0xODkuNjMtNzEuNzY2LTIuNTE0LTcuMzc5Ny0zLjY5MDQtMTAuODMyLTMuNzA3Ny03Ljg5NjQtMC4wMTc0LTIuOTM1Ny0xLjE5MzcgMC41MTY2OS0zLjcwNzcgNy44OTY0LTEzLjcxNCA0MC4yNTUtNjcuMjMzIDE5Ny4zNi0xODkuNjMgNzEuNzY2LTY0LjQ0NC02Ni4xMjgtMzQuNjA1LTEzMi4yNiA4Mi42OTctMTUyLjIyLTY3LjEwOCAxMS40MjEtMTQyLjU1LTcuNDQ5MS0xNjMuMjUtODEuNDMzLTUuOTU2Mi0yMS4yODItMTYuMTExLTE1Mi4zNi0xNi4xMTEtMTcwLjA3IDAtODguNjg3IDc3Ljc0Mi02MC44MTYgMTI1LjcyLTI0Ljc5NXoiIGZpbGw9IiMxMTg1ZmUiLz4KPC9zdmc+Cg==",
      backgroundColor: "#151D28",
    },
    version: "3.0.0",
    author: "ebiggz",
    repo: "https://github.com/ebiggz/firebot-plugin-bluesky",
    tags: ["bluesky", "integration"],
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
