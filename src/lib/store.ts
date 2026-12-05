import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { site } from "@content/site";

/**
 * Tiny file-based storage. It is enough for a portfolio and has no database to set up.
 * Replace the functions below with your own database later; nothing else in the app needs to change.
 * Note: it needs a writable, persistent disk (a VPS or a Docker volume), not a serverless filesystem.
 */

const dataDir = () => path.resolve(process.env.DATA_DIR || "./data");

let queue: Promise<unknown> = Promise.resolve();
function exclusive<T>(job: () => Promise<T>): Promise<T> {
  const run = queue.then(job, job);
  queue = run.catch(() => undefined);
  return run;
}

async function readJson<T>(name: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await fs.readFile(path.join(dataDir(), name), "utf8")) as T;
  } catch {
    return fallback;
  }
}

async function writeJson(name: string, value: unknown): Promise<void> {
  await fs.mkdir(dataDir(), { recursive: true });
  const target = path.join(dataDir(), name);
  const tmp = `${target}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, target);
}

/* ------------------------------- messages ------------------------------- */

export type StoredMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  locale: string;
  ip: string;
  createdAt: string;
};

export function addMessage(input: Omit<StoredMessage, "id" | "createdAt">): Promise<StoredMessage> {
  return exclusive(async () => {
    const all = await readJson<StoredMessage[]>("messages.json", []);
    const saved: StoredMessage = { ...input, id: randomUUID(), createdAt: new Date().toISOString() };
    all.push(saved);
    await writeJson("messages.json", all);
    return saved;
  });
}

export function listMessages(): Promise<StoredMessage[]> {
  return exclusive(async () => {
    const all = await readJson<StoredMessage[]>("messages.json", []);
    return all.slice().reverse();
  });
}

/* ------------------------------- followers ------------------------------ */

type Follower = { vid: string; at: string };

export function followerCount(): Promise<number> {
  return exclusive(async () => {
    const all = await readJson<Follower[]>("followers.json", []);
    return site.followersBase + all.length;
  });
}

export function isFollowing(vid: string | undefined): Promise<boolean> {
  if (!vid) return Promise.resolve(false);
  return exclusive(async () => {
    const all = await readJson<Follower[]>("followers.json", []);
    return all.some((f) => f.vid === vid);
  });
}

export function setFollowing(vid: string, follow: boolean): Promise<number> {
  return exclusive(async () => {
    const all = await readJson<Follower[]>("followers.json", []);
    const has = all.some((f) => f.vid === vid);
    let next = all;
    if (follow && !has) next = [...all, { vid, at: new Date().toISOString() }];
    if (!follow && has) next = all.filter((f) => f.vid !== vid);
    if (next !== all) await writeJson("followers.json", next);
    return site.followersBase + next.length;
  });
}
