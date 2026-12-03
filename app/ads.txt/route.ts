// Serves /ads.txt. The record must be copied from your approved AdSense account (never invented).
export const dynamic = "force-dynamic";
export function GET() {
  const record = process.env.ADSENSE_ADS_TXT_RECORD?.trim();
  const body = record
    ? record + "\n"
    : "# FinoraFlow: no AdSense record configured. Set ADSENSE_ADS_TXT_RECORD from your approved AdSense account.\n";
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
