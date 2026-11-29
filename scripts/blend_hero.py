from PIL import Image, ImageFilter
import numpy as np

img = Image.open('public/hero-landmarks-globe.jpg').convert('RGBA')
w, h = img.size

# Create a gradient alpha mask that fades out on left and top/bottom edges
# so it seamlessly dissolves into the dark background
mask = Image.new('L', (w, h), 255)
# Fade out on the left edge (first 15% of width)
for x in range(int(w * 0.15)):
    alpha = int(255 * (x / (w * 0.15)))
    for y in range(h):
        mask.putpixel((x, y), min(mask.getpixel((x, y)), alpha))

# Fade out on top edge (first 8% of height)
for y in range(int(h * 0.08)):
    alpha = int(255 * (y / (h * 0.08)))
    for x in range(w):
        mask.putpixel((x, y), min(mask.getpixel((x, y)), alpha))

# Fade out on bottom edge (last 10% of height)
for y in range(int(h * 0.90), h):
    alpha = int(255 * ((h - 1 - y) / (h * 0.10)))
    for x in range(w):
        mask.putpixel((x, y), min(mask.getpixel((x, y)), alpha))

img.putalpha(mask)
img.save('public/hero-landmarks-globe-blended.png', 'PNG')
print("Blended hero graphic created!")
