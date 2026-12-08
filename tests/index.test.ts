import { createExecutionContext, waitOnExecutionContext } from "cloudflare:test";
import { env } from "cloudflare:workers";
import { expect, it } from "vitest";

import worker from "../src";

it("renders the home page with the request URL", async () => {
  const request = new Request("https://robobub.luxass.dev/");
  const response = await worker.fetch(request, env as CloudflareBindings);

  expect(response.status).toBe(200);
  expect(await response.text()).toContain(
    '<meta property="og:url" content="https://robobub.luxass.dev"',
  );
});

it("responds with a 404", async () => {
  const request = new Request("https://robobub.luxass.dev/not-found");
  const ctx = createExecutionContext();
  const response = await worker.fetch(request, env as CloudflareBindings);
  await waitOnExecutionContext(ctx);

  expect(response.status).toBe(404);
  expect(await response.json()).toEqual({
    path: "/not-found",
    message: "Not found",
    status: 404,
    timestamp: expect.any(String),
  });
});
