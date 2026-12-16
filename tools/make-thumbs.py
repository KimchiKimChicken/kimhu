"""
make-thumbs.py — makes small preview versions of your photos so the website loads fast.

Run it after adding photos to the "photos" folder:
    Windows:  double-click this file, or run   py tools/make-thumbs.py
    Mac:      python3 tools/make-thumbs.py

First time only, install the image library:
    Windows:  py -m pip install pillow
    Mac:      python3 -m pip install pillow

What it does:
- creates photos/thumbs/<same name>  (about 900 px, used in the grids and country cards)
- keeps the photo's rotation and colours
- writes code/photo-sizes.js so the page can reserve the right space for every photo
- your original photos are never changed
"""
import os, sys, json

try:
    from PIL import Image, ImageOps
except ImportError:
    print("Pillow is not installed. Run:  py -m pip install pillow   (Mac: python3 -m pip install pillow)")
    input("Press Enter to close…")
    sys.exit(1)

THUMB_LONG_EDGE = 900      # pixels — sharp in the grids, also on high-resolution phone screens
QUALITY = 82
EXTS = (".jpg", ".jpeg", ".png", ".webp")

here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))   # the website folder
photos = os.path.join(here, "photos")
thumbs = os.path.join(photos, "thumbs")
os.makedirs(thumbs, exist_ok=True)

sizes, made, skipped, big = {}, 0, 0, []
names = sorted(f for f in os.listdir(photos) if f.lower().endswith(EXTS) and os.path.isfile(os.path.join(photos, f)))

for name in names:
    src = os.path.join(photos, name)
    dst = os.path.join(thumbs, name)
    with Image.open(src) as im:
        icc = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)            # apply the camera's rotation
        sizes["photos/" + name] = [im.width, im.height]
        if max(im.size) > 3000 or os.path.getsize(src) > 2_000_000:
            big.append(f"{name} ({im.width}×{im.height}, {os.path.getsize(src) / 1e6:.1f} MB)")
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            skipped += 1
            continue
        t = im.copy()
        t.thumbnail((THUMB_LONG_EDGE, THUMB_LONG_EDGE), Image.LANCZOS)
        if dst.lower().endswith((".jpg", ".jpeg")) and t.mode != "RGB":
            t = t.convert("RGB")
        opts = {"quality": QUALITY, "optimize": True}
        if dst.lower().endswith((".jpg", ".jpeg")):
            opts["progressive"] = True
        if icc:
            opts["icc_profile"] = icc                # keep the colours the same
        t.save(dst, **opts)
        made += 1

# previews of photos you deleted
orphans = [f for f in os.listdir(thumbs) if f.lower().endswith(EXTS) and f not in names]

with open(os.path.join(here, "code", "photo-sizes.js"), "w", encoding="utf-8") as f:
    f.write("/* Made by make-thumbs.py — width and height of every photo. No need to edit. */\n")
    f.write("const PHOTO_SIZES = {\n" + ",\n".join(f"  {json.dumps(k, ensure_ascii=False)}: [{w}, {h}]" for k, (w, h) in sizes.items()) + "\n};\n")

print(f"Done: {made} new preview(s), {skipped} already up to date, {len(names)} photos in total.")
if big:
    print("\nThese photos are very large — exporting them at about 1920–2500 px makes the full-screen view load faster:")
    for b in big:
        print("  -", b)
if orphans:
    print("\nPreviews without a photo (you can delete these from photos/thumbs):")
    for o in orphans:
        print("  -", o)
if os.name == "nt" and not sys.stdin is None:
    try:
        input("\nPress Enter to close…")
    except EOFError:
        pass
