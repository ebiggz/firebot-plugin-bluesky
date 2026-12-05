import { BLUESKY_INTEGRATION_ID } from "../constants";
import { BlueskyEvent } from "../types";
import firebot, { VariableConfig } from "@crowbartools/firebot-types";

export const blueskyVariables = [
  ...buildBlueskyProfileVariables("blueskyUser", [
    BlueskyEvent.Follow,
    BlueskyEvent.Like,
    BlueskyEvent.Repost,
  ]),
  ...buildBlueskyPostVariables("blueskyPost", [
    BlueskyEvent.Like,
    BlueskyEvent.Reply,
    BlueskyEvent.Repost,
    BlueskyEvent.Mention,
    BlueskyEvent.Quote,
  ]),
  ...buildBlueskyPostVariables("blueskyParentPost", [BlueskyEvent.Reply]),
  ...buildBlueskyPostVariables("blueskyQuotedPost", [BlueskyEvent.Quote]),
];

function buildBlueskyProfileVariables(prefix: string, events: BlueskyEvent[]) {
  const profileProperties: [property: string, description: string][] = [
    ["Handle", "The user's handle"],
    ["DisplayName", "The user's display name"],
    ["AvatarUrl", "The user's avatar URL"],
    ["Bio", "The user's bio"],
    ["BannerUrl", "The user's banner URL"],
    ["Id", "The user's atproto DID"],
  ];
  return profileProperties.map(([property, description]) =>
    firebot.factories.variables.createEventDataVariable(
      buildBlueskyVariable(`${prefix}${property}`, description, events),
    ),
  );
}

function buildBlueskyPostVariables(prefix: string, events: BlueskyEvent[]) {
  const postProperties: [property: string, description: string][] = [
    ["Text", "The post's text"],
    ["AtUri", "The post's atproto URI"],
  ];
  return [
    ...postProperties.map(([property, description]) =>
      firebot.factories.variables.createEventDataVariable(
        buildBlueskyVariable(`${prefix}${property}`, description, events),
      ),
    ),
    ...buildBlueskyProfileVariables(`${prefix}Author`, events),
  ];
}

function buildBlueskyVariable(
  eventProperty: string,
  description: string,
  events: BlueskyEvent[],
): VariableConfig {
  return {
    handle: eventProperty,
    description: description,
    events: events.map((event) => `${BLUESKY_INTEGRATION_ID}:${event}`),
    eventMetaKey: eventProperty,
    type: "text",
  };
}
