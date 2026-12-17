import "dotenv/config";
import { cert, initializeApp } from "firebase-admin";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const localServiceAccountPath = fileURLToPath(
  new URL("../serviceAccountKey.json", import.meta.url),
);
const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

const serviceAccount = serviceAccountJson
  ? JSON.parse(serviceAccountJson)
  : existsSync(localServiceAccountPath)
    ? JSON.parse(readFileSync(localServiceAccountPath, "utf8"))
    : null;

if (!serviceAccount) {
  throw new Error(
    "Firebase credentials are missing. Set FIREBASE_SERVICE_ACCOUNT_JSON or provide backend/serviceAccountKey.json.",
  );
}

export const app = initializeApp({
  credential: cert(serviceAccount),
});