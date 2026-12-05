import { serve } from "@hono/node-server";
import { context, createServer, getServerPort, reddit } from "@devvit/web/server";
import type { UiResponse } from "@devvit/web/shared";
import { Hono } from "hono";

const app = new Hono();

app.post("/internal/menu/create-post", async (c) => {
  const subredditName = context.subredditName;
  if (!subredditName) {
    return c.json(
      { showToast: "This action must be run from a subreddit." } satisfies UiResponse,
      400
    );
  }

  if (!context.userId) {
    return c.json(
      { showToast: "Sign in as a subreddit moderator to create this post." } satisfies UiResponse,
      403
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
        { showToast: "Moderator post permission is required to create HOST ZERO." } satisfies UiResponse,
        403
      );
    }

    const post = await reddit.submitCustomPost({
      subredditName,
      title: "HOST ZERO",
      entry: "default",
      textFallback:
        "HOST ZERO - Interactive Scientific Simulation & Oral Health Education",
      styles: {
        backgroundColor: "#FFF8F1FF",
        backgroundColorDark: "#211720FF",
        height: "REGULAR",
      },
    });

    return c.json({ showToast: "HOST ZERO interactive post created." } satisfies UiResponse);
  } catch (error) {
    console.error("HOST ZERO custom post creation failed.", error);
    return c.json(
      { showToast: "HOST ZERO post could not be created." } satisfies UiResponse,
      500
    );
  }
});

serve({
  fetch: app.fetch,
  createServer,
  port: getServerPort(),
});
