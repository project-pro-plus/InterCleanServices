import "server-only";
import { ADMIN_PATH } from "@/shared/admin-path";

/** Public base URL of the admin, e.g. "/admin". */
export function adminBase(): string {
  return `/${ADMIN_PATH}`;
}
