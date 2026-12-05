import { serve } from "@hono/node-server";
import { context, createServer, getServerPort, reddit } from "@devvit/web/server";
import type { UiResponse } from "@devvit/web/shared";
import { Hono } from "hono";

const app = new Hono();

app.post("/internal/menu/create-post", async (c) => {
  const subredditName = context.subredditName;
  if (!subredditName) {
    return c.json(
      { showToast: "This action must be run from a subreddit." } satisfies UiResponse
    );
  }

  if (!context.userId) {
    return c.json(
      { showToast: "Sign in as a subreddit moderator to create this post." } satisfies UiResponse
    );
  }

  try {
    const user = await reddit.getUserById(context.userId);
    const permissions = await user?.getModPermissionsForSubreddit(subredditName);
    const canCreatePosts = permissions?.some(
      (permission) => permission === "all" || permission === "posts"
    );

    if (!canCreatePosts) {
      return c.json(
        { showToast: "Moderator post permission is required to create HOST ZERO." } satisfies UiResponse
      );
    }

    const post = await reddit.submitCustomPost({
      subredditName,
      title: "HOST ZERO",
      entry: "default",
      textFallback: {
        text: "HOST ZERO - Interactive Scientific Simulation & Oral Health Education",
      },
    });

    return c.json({ showToast: "HOST ZERO interactive post created." } satisfies UiResponse);
  } catch (error) {
    console.error("HOST ZERO custom post creation failed.", error);
    return c.json(
      { showToast: "HOST ZERO post could not be created." } satisfies UiResponse
    );
  }
});

serve({
  fetch: app.fetch,
  createServer,
  port: getServerPort(),
});
