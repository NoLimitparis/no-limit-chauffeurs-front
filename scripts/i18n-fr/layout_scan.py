"""Scan every EN/FR page for layout defects caused by text length.
For each page and viewport, collects visible text elements with:
 - key (DOM path), tag, lines, overflow (text clipped), occluded (text covered by another element)
Then compares the target language (FR by default) to EN.
Usage: python3 layout_scan.py BASE_URL URLS_FILE OUT_JSON [LOCALE, default fr]
"""
import asyncio, json, sys
from playwright.async_api import async_playwright

BASE, URLS, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
TARGET = sys.argv[4] if len(sys.argv) > 4 else "fr"
VIEWPORTS = {"desktop": (1440, 900), "mobile": (390, 844)}

JS = r"""
() => {
  const vis = (el) => { const s = getComputedStyle(el); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05; };
  const fixedAnc = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const p = getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') return true; } return false; };
  const key = (el) => { const parts = []; for (let e = el; e && e !== document.body; e = e.parentElement) { let i = 1, s = e; while ((s = s.previousElementSibling)) if (s.tagName === e.tagName) i++; parts.push(e.tagName.toLowerCase() + i); } return parts.reverse().join('/'); };
  const out = [];
  const els = document.querySelectorAll('body *');
  for (const el of els) {
    if (['SCRIPT','STYLE','NOSCRIPT','SVG','PATH','IMG','BR'].includes(el.tagName)) continue;
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (own.length < 2) continue;
    if (!vis(el) || fixedAnc(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    // line count from text rects
    const range = document.createRange(); range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter(x => x.width > 1);
    const tops = new Set(rects.map(x => Math.round(x.top / 4)));
    const s = getComputedStyle(el);
    const clipX = el.scrollWidth > el.clientWidth + 2 && (s.overflow !== 'visible' || s.textOverflow === 'ellipsis' || s.whiteSpace === 'nowrap');
    const clipY = el.scrollHeight > el.clientHeight + 2 && s.overflowY !== 'visible' && s.overflowY !== 'auto' && s.overflowY !== 'scroll';
    // text wider than the viewport / parent box
    const parent = el.parentElement.getBoundingClientRect();
    const spill = rects.some(x => x.right > window.innerWidth + 1 || x.left < -1);
    // occlusion: sample the middle of each text line
    let occluded = 0, samples = 0;
    for (const x of rects.slice(0, 6)) {
      for (const fx of [0.2, 0.5, 0.8]) {
        const px = x.left + x.width * fx, py = x.top + x.height / 2;
        if (px < 0 || py < 0 || px > window.innerWidth || py > window.innerHeight) continue;
        samples++;
        const top = document.elementFromPoint(px, py);
        if (top && top !== el && !el.contains(top) && !top.contains(el) && !fixedAnc(top)) occluded++;
      }
    }
    out.push({ k: key(el), tag: el.tagName.toLowerCase(), t: own.slice(0, 90), lines: tops.size, w: Math.round(r.width),
      clip: clipX || clipY, spill, occ: samples ? +(occluded / samples).toFixed(2) : 0,
      btn: !!el.closest('a,button,label,[role=button]') });
  }
  return out;
}
"""

async def scan(browser, url, vp):
    w, h = VIEWPORTS[vp]
    ctx = await browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
    page = await ctx.new_page()
    try:
        await page.goto(url, wait_until="networkidle", timeout=90000)
        await page.wait_for_timeout(600)
        full = await page.evaluate("document.documentElement.scrollHeight")
        # tall viewport so elementFromPoint covers the whole page
        await page.set_viewport_size({"width": w, "height": min(full, 16000)})
        await page.evaluate("window.scrollTo(0,0)")
        await page.wait_for_timeout(500)
        data = await page.evaluate(JS)
        return data
    except Exception as e:
        return {"error": str(e)[:200]}
    finally:
        await ctx.close()

async def main():
    paths = [l.strip() for l in open(URLS) if l.strip()]
    results = {}
    sem = asyncio.Semaphore(4)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        async def job(path, loc, vp):
            async with sem:
                results[f"{loc}|{vp}|{path}"] = await scan(browser, f"{BASE}/{loc}{path}", vp)
                if len(results) % 40 == 0:
                    print(len(results), flush=True); json.dump(results, open(OUT, "w"))
        await asyncio.gather(*[job(pth, loc, vp) for pth in paths for loc in ("en", TARGET) for vp in VIEWPORTS])
        await browser.close()
    json.dump(results, open(OUT, "w"))
    print("done", len(results))

asyncio.run(main())
