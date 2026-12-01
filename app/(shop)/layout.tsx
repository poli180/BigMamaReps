import { MaisonShell } from "@/components/maison/shell";
import "./maison.css";
export default function MaisonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MaisonShell>{children}</MaisonShell>;
}
