import { redirect } from "next/navigation";

// The live monitor is staff-only. Kept as a redirect so old links still work.
export default function MonitorPage() {
  redirect("/staff");
}
