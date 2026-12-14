import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const BEL = "\x07";

export default function (pi: ExtensionAPI) {
  // agent_end can still be followed by retries, compaction or queued messages;
  // agent_settled fires only once pi is idle and waiting for input.
  pi.on("agent_settled", async (_event, ctx) => {
    if (ctx.hasUI) process.stdout.write(BEL);
  });
}
