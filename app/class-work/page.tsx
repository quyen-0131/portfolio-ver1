import { permanentRedirect } from "next/navigation";

// Class work now lives on the Analytics page; keep old links working.
export default function ClassWorkRedirect() {
  permanentRedirect("/analytics");
}
