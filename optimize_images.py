
from PIL import Image, ImageOps
from pathlib import Path

FOLDER = Path("public/images/saurabh")
MAX_SIZE = (1200, 1200)
QUALITY = 85

total_original = 0
total_optimized = 0

print("\nPORTRAIT IMAGE OPTIMIZATION")
print("=" * 65)

for number in range(1, 5):
    source = FOLDER / f"hero-portrait-{number}.png"
    output = FOLDER / f"hero-portrait-{number}.webp"

    if not source.exists():
        print(f"Missing file: {source.name}")
        continue

    original_size = source.stat().st_size

    with Image.open(source) as original:
        image = ImageOps.exif_transpose(original)

        if "A" in image.getbands() or "transparency" in image.info:
            image = image.convert("RGBA")
        else:
            image = image.convert("RGB")

        image.thumbnail(
            MAX_SIZE,
            Image.Resampling.LANCZOS
        )

        image.save(
            output,
            format="WEBP",
            quality=QUALITY,
            method=6
        )

    optimized_size = output.stat().st_size

    reduction = (
        1 - optimized_size / original_size
    ) * 100

    total_original += original_size
    total_optimized += optimized_size

    print(f"\n{source.name}")
    print(f"Original:  {original_size / 1024:.2f} KB")
    print(f"Optimized: {optimized_size / 1024:.2f} KB")
    print(f"Reduction: {reduction:.2f}%")

print("\n" + "=" * 65)
print(f"Original total:  {total_original / 1024:.2f} KB")
print(f"Optimized total: {total_optimized / 1024:.2f} KB")

if total_original:
    savings = (1 - total_optimized / total_original) * 100
    print(f"Total reduction: {savings:.2f}%")

print("\nOriginal PNG files have been preserved.")
