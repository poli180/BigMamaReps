// Manual maintenance only. Never invoked by build, seed, migration or deployment.
// Usage: node scripts/retire-legacy-catalog.mjs --backup <absolute-backup-path> --apply
import { PrismaClient } from "@prisma/client";
import { writeFile } from "node:fs/promises";
import path from "node:path";
const backup = process.argv[process.argv.indexOf("--backup") + 1];
if (!process.argv.includes("--apply") || !backup || !path.isAbsolute(backup))
  throw new Error(
    "Provide --backup <absolute-path> --apply. A complete database backup must also exist.",
  );
const url = process.env.SHOP_DATABASE_URL || process.env.DATABASE_URL;
if (!url) throw new Error("No database configured.");
const db = new PrismaClient({ datasourceUrl: url });
try {
  await db.$transaction(
    async (tx) => {
      await tx.$executeRawUnsafe(
        'LOCK TABLE "Product", "Variant", "VariantImage", "Category", "OrderItem" IN SHARE ROW EXCLUSIVE MODE',
      );
      const products = await tx.product.findMany({
        include: { variants: { include: { images: true } } },
      });
      const categories = await tx.category.findMany();
      const references = await tx.orderItem.count();
      await writeFile(
        backup,
        JSON.stringify(
          { exportedAt: new Date().toISOString(), products, categories },
          null,
          2,
        ),
        { flag: "wx", mode: 0o600 },
      );
      if (references)
        throw new Error(
          "Backup saved. Existing order references prevent deletion. No records changed; plan an archival migration first.",
        );
      await tx.variantImage.deleteMany();
      await tx.variant.deleteMany();
      await tx.product.deleteMany();
      await tx.category.deleteMany();
    },
    { timeout: 30000 },
  );
  console.log(
    "Catalog removed; backup written. Admin schema and settings retained.",
  );
} finally {
  await db.$disconnect();
}
