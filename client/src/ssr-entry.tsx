// Server-side render entry, used only at build time to put real markup into
// each route's HTML file. The browser bundle is untouched.
import React from "react";
import { Writable } from "stream";
import { renderToPipeableStream } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";

export function renderToHtml(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const out = new Writable({
      write(chunk, _enc, cb) {
        chunks.push(Buffer.from(chunk));
        cb();
      },
    });
    out.on("finish", () => resolve(Buffer.concat(chunks).toString("utf8")));
    out.on("error", reject);

    let settled = false;
    const { pipe } = renderToPipeableStream(
      React.createElement(Router, { ssrPath: path }, React.createElement(App)),
      {
        onAllReady() {
          pipe(out);
        },
        onShellError(err) {
          if (!settled) {
            settled = true;
            reject(err);
          }
        },
        onError(err) {
          console.error("[ssr]", path, String(err));
        },
      }
    );
  });
}
