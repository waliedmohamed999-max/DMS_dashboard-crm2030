import { cookies } from "next/headers";
import { verifyToken } from "./auth";

export function getAuthToken() {
  const cookieStore = cookies();
  return cookieStore.get("dms_token")?.value || null;
}

export function getAuthPayload() {
  const token = getAuthToken();
  if (!token) return null;
  return verifyToken(token);
}
