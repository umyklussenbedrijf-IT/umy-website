// Reads a *public* Google Drive folder (shared "Anyone with the link") and
// lists the images inside it, so the owner can add photos simply by dropping
// them into the folder, no redeploy needed. Filenames are ignored on purpose.

const API_KEY = import.meta.env.VITE_GDRIVE_API_KEY as string | undefined;
// Folder id from the shared folder link .../folders/<THIS_PART>
const FOLDER_ID =
  (import.meta.env.VITE_GDRIVE_FOLDER_ID as string | undefined) ||
  "186VnuQ0_EXvANJlMJDtKN90cfiBVhgTf";

export const driveConfigured = Boolean(API_KEY && FOLDER_ID);

export type DriveImage = { id: string; createdTime?: string };

/** A hotlinkable image URL for a public Drive file at the requested width. */
export function driveImageUrl(id: string, width = 1200) {
  return `https://drive.google.com/thumbnail?id=${id}&sz=w${width}`;
}

export async function fetchDriveImages(): Promise<DriveImage[]> {
  if (!API_KEY || !FOLDER_ID) throw new Error("drive-not-configured");

  const q = `'${FOLDER_ID}' in parents and mimeType contains 'image/' and trashed = false`;
  const params = new URLSearchParams({
    q,
    key: API_KEY,
    fields: "files(id,createdTime)",
    orderBy: "createdTime desc",
    pageSize: "1000",
    supportsAllDrives: "true",
    includeItemsFromAllDrives: "true",
  });

  const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
  if (!res.ok) {
    throw new Error(`drive-http-${res.status}`);
  }
  const data = (await res.json()) as { files?: DriveImage[] };
  return data.files ?? [];
}
