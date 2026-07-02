import type { Payload } from "payload";
import { syncDoctorOrder } from "./doctor-sync";

const run = async () => {
  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });
  console.log("Syncing doctor display order…");
  await syncDoctorOrder(payload);
  console.log("Done.");
  process.exit(0);
};

try {
  await run();
} catch (error) {
  console.error(error);
  process.exit(1);
}
