import { db } from "../lib/db";
import { defaults } from "../lib/settings";
async function main() {
  await db.shopSettings.upsert({
    where: { id: "shop" },
    update: {},
    create: { id: "shop", data: defaults },
  });
  console.log("Settings initialized; no catalog products are seeded.");
}
main()
  .catch((e) => {
    console.error(e.name);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
