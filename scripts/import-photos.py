"""Build web-ready photos and a manifest from the business's album folders."""

import argparse
import hashlib
import json
import re
from pathlib import Path

from PIL import Image, ImageOps

SITE = Path(__file__).resolve().parents[1]
PHOTO_FORMATS = {".jpg", ".jpeg", ".png", ".webp"}


def save_photo(image, path, limit, quality):
    output = image.copy()
    output.thumbnail((limit, limit), Image.Resampling.LANCZOS)
    output.save(path, "WEBP", quality=quality, method=4)
    return output.size


def import_album(root, album):
    folder = root / album["folder"]
    if not folder.is_dir():
        raise FileNotFoundError(folder)

    destination = SITE / "public" / "albums" / album["id"]
    destination.mkdir(parents=True, exist_ok=True)
    photos = []
    seen = set()
    files = sorted(path for path in folder.iterdir() if path.suffix.lower() in PHOTO_FORMATS)
    for file in files:
        # Social exports append " - Copy" or "(1)" to some duplicates.
        stem = re.sub(r"\s+(?:- Copy(?: \(\d+\))?|\(\d+\))$", "", file.stem, flags=re.I)
        key = "-".join(stem.split("_")[:2])
        if not re.fullmatch(r"[a-zA-Z\d-]+", key):
            key = hashlib.sha256(stem.encode()).hexdigest()[:16]

        with Image.open(file) as original:
            image = ImageOps.exif_transpose(original).convert("RGB")
        signature = hashlib.sha256(image.tobytes()).hexdigest()
        if key in seen or signature in seen:
            continue
        seen.update((key, signature))

        width, height = save_photo(image, destination / f"{key}.webp", 1600, 86)
        save_photo(image, destination / f"{key}-thumb.webp", 520, 79)
        photos.append({"key": key, "width": width, "height": height})

    if not photos or not any(photo["key"].split("-")[0] == album["cover"] for photo in photos):
        raise ValueError(f"Missing cover for {album['id']}")

    # Clear generated copies for photos removed from this album on a later import.
    kept = {f"{photo['key']}{suffix}.webp" for photo in photos for suffix in ("", "-thumb")}
    for photo in destination.glob("*.webp"):
        if photo.name not in kept:
            photo.unlink()
    return photos


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Folder containing the Vow Multimedia photo albums")
    root = parser.parse_args().source.resolve()
    albums = json.loads((SITE / "album-definitions.json").read_text(encoding="utf-8"))
    manifest = {album["id"]: import_album(root, album) for album in albums}
    (SITE / "album-photos.json").write_text(json.dumps(manifest, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Imported {sum(map(len, manifest.values()))} photos in {len(albums)} albums.")


if __name__ == "__main__":
    main()
