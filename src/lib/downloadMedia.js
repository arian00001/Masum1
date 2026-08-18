/**
 * Collects every image and video URL used in the portfolio content and
 * triggers sequential browser downloads. A short delay between downloads
 * avoids the browser's mass-download popup blocker.
 */
export function collectMediaUrls(content) {
  const urls = new Set();
  const push = (u) => {
    if (typeof u === "string" && u.trim()) urls.add(u.trim());
  };
  push(content?.developer?.avatar);
  (content?.projects || []).forEach((p) => { push(p.image); push(p.videoUrl); });
  (content?.gallery || []).forEach((g) => push(g.url));
  (content?.testimonials || []).forEach((t) => push(t.avatar));
  (content?.services || []).forEach((s) => push(s.image));
  return [...urls];
}

function fileName(url) {
  const clean = url.split("?")[0].split("#")[0];
  return clean.split("/").pop() || "media";
}

export async function downloadAllMedia(urls, onProgress) {
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    try {
      const res = await fetch(url, { mode: "cors" });
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = fileName(url);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
    } catch {
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName(url);
      a.target = "_blank";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
    onProgress?.(i + 1, urls.length);
    await new Promise((r) => setTimeout(r, 500));
  }
}