import { access } from "node:fs/promises";
import path from "node:path";
import { Home } from "@/components/maison/home";
export default async function Page() {
  const hasVideo = await access(
    path.join(process.cwd(), "public/media/hero.mp4"),
  )
    .then(() => true)
    .catch(() => false);
  return <Home hasVideo={hasVideo} />;
}
