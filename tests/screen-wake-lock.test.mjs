import { test } from "node:test"
import assert from "node:assert/strict"
import { keepScreenAwake } from "../lib/screen-wake-lock.ts"

class Page extends EventTarget {
  visibilityState = "visible"
  show(value) {
    this.visibilityState = value
    this.dispatchEvent(new Event("visibilitychange"))
  }
}
class Lock extends EventTarget {
  released = false
  async release() {
    this.released = true
    this.dispatchEvent(new Event("release"))
  }
}
const flush = () => new Promise((resolve) => setImmediate(resolve))

test("holds the screen for QR view, releases when hidden, reacquires on return", async () => {
  const page = new Page()
  const locks = []
  const stop = keepScreenAwake(page, { request: async (type) => {
    assert.equal(type, "screen")
    const held = new Lock()
    locks.push(held)
    return held
  } })
  await flush()
  assert.equal(locks.length, 1)
  assert.equal(locks[0].released, false)
  page.show("hidden")
  assert.equal(locks[0].released, true)
  page.show("visible")
  await flush()
  assert.equal(locks.length, 2)
  stop()
  assert.equal(locks[1].released, true)
  page.show("visible")
  await flush()
  assert.equal(locks.length, 2)
})

test("a request resolving after QR dismissal is released immediately", async () => {
  let resolve
  const held = new Lock()
  const stop = keepScreenAwake(new Page(), {
    request: () => new Promise((done) => { resolve = done }),
  })
  stop()
  resolve(held)
  await flush()
  assert.equal(held.released, true)
})

test("visibility changes during a pending request do not leak or duplicate locks", async () => {
  const page = new Page()
  const first = new Lock()
  const second = new Lock()
  let calls = 0
  let resolve
  const stop = keepScreenAwake(page, { request: () => {
    calls++
    return calls === 1 ? new Promise((done) => { resolve = done }) : Promise.resolve(second)
  } })
  page.show("hidden")
  page.show("visible")
  assert.equal(calls, 1)
  resolve(first)
  await flush()
  assert.equal(first.released, true)
  assert.equal(calls, 2)
  assert.equal(second.released, false)
  stop()
  assert.equal(second.released, true)
})

test("unsupported or denied requests silently preserve normal QR use", async () => {
  keepScreenAwake(new Page(), undefined)()
  let calls = 0
  const stop = keepScreenAwake(new Page(), { request: async () => {
    calls++
    throw new Error("NotAllowedError")
  } })
  await flush()
  assert.equal(calls, 1)
  stop()
})
