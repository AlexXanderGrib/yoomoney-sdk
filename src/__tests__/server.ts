import express from "express";
import { once } from "node:events";
import { onTestFinished } from "vitest";

export async function createMockServer(parseBody = true) {
  const app = express();
  if (parseBody) app.use(express.urlencoded({ extended: false }));

  const server = app.listen(0, "127.0.0.1");
  onTestFinished(() => server[Symbol.asyncDispose]());
  await once(server, "listening");

  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Missing TCP port");
  return { app, url: `http://127.0.0.1:${address.port}` };
}
