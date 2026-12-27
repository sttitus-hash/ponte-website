/**
 * Lets getponte.com/i/CODE open the mobile app. Apple and Google check these two files.
 * They need two public values from the store accounts, and answer 404 until those are set:
 *   APPLE_TEAM_ID          Apple Developer > Membership (10 characters)
 *   ANDROID_CERT_SHA256    Play Console > App integrity > App signing key certificate, SHA-256. Commas between several.
 * The app's store ID cannot change without losing its current users, so it keeps its original name.
 */
const APP_ID = "com.vetmeblock.app";
const json = (body: unknown) => (body ? Response.json(body, { headers: { "Cache-Control": "public, max-age=3600" } }) : new Response("Not found", { status: 404 }));

export const appleFile = () => {
  const team = (process.env.APPLE_TEAM_ID ?? "").trim();
  return json(/^[A-Z0-9]{10}$/.test(team) && { applinks: { details: [{ appIDs: [`${team}.${APP_ID}`], components: [{ "/": "/i/*" }] }] } });
};

export const androidFile = () => {
  const certs = (process.env.ANDROID_CERT_SHA256 ?? "").split(",").map((c) => c.trim().toUpperCase()).filter((c) => /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(c));
  return json(certs.length > 0 && [{ relation: ["delegate_permission/common.handle_all_urls"], target: { namespace: "android_app", package_name: APP_ID, sha256_cert_fingerprints: certs } }]);
};
