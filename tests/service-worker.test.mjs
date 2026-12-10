import { test } from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import vm from "node:vm"
const source = await readFile(
  new URL("../public/sw.js", import.meta.url),
  "utf8"
)
function worker(fetch = async () => ({ source: "network" })) {
  const listeners = new Map()
  const fallback = { source: "public offline page" }
  vm.runInNewContext(source, {
    URL,
    Response,
    fetch,
    self: {
      location: { origin: "https://example.test" },
      addEventListener: (type, cb) => listeners.set(type, cb),
    },
    caches: {
      match: async (path) => (path === "/offline.html" ? fallback : undefined),
    },
  })
  function dispatch(path, { method = "GET", mode = "cors" } = {}) {
    let response
    listeners.get("fetch")({
      request: {
        url: new URL(path, "https://example.test").href,
        method,
        mode,
      },
      respondWith: (value) => {
        response = value
      },
    })
    return response
  }
  return { dispatch, fallback }
}
test("does not intercept APIs, RSC, static chunks, tokens or writes", () => {
  const { dispatch } = worker()
  for (const path of [
    "/api/member",
    "/?token=private&_rsc=123",
    "/_next/static/chunks/app.js",
    "/brand/rumi.svg?token=private",
    "https://other.test/brand/rumi.svg",
  ])
    assert.equal(dispatch(path), undefined)
  assert.equal(dispatch("/api/redeem", { method: "POST" }), undefined)
})
test("membership navigation always uses network, never saved HTML", async () => {
  const calls = []
  const { dispatch } = worker(async (request) => {
    calls.push(request.url)
    return { source: "network" }
  })
  assert.equal(
    (await dispatch("/?token=private", { mode: "navigate" })).source,
    "network"
  )
  assert.deepEqual(calls, ["https://example.test/?token=private"])
})
test("offline navigation falls back to the public page", async () => {
  const { dispatch, fallback } = worker(async () => {
    throw new Error("offline")
  })
  assert.equal(await dispatch("/", { mode: "navigate" }), fallback)
})
