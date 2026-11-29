from PIL import Image

logo_img = Image.open('public/pr-immigration-logo-official.jpg')
lw, lh = logo_img.size

# Let's crop a tight horizontal logo or full badge
# Center of 1024x682 is (512, 341)
# The logo is from roughly x: 100 to 924, y: 150 to 550
# Let's analyze bounding box by color thresholding from background
bg_color = logo_img.getpixel((10, 10))
print("Background color:", bg_color)

# Find bbox of non-bg pixels
# bg is dark blue e.g. (2, 11, 30)
box = []
for y in range(lh):
    for x in range(lw):
        p = logo_img.getpixel((x, y))
        # if diff with bg > 30
        diff = abs(p[0] - bg_color[0]) + abs(p[1] - bg_color[1]) + abs(p[2] - bg_color[2])
        if diff > 40:
            if not box:
                box = [x, y, x, y]
            else:
                box[0] = min(box[0], x)
                box[1] = min(box[1], y)
                box[2] = max(box[2], x)
                box[3] = max(box[3], y)

print("Bounding box of logo content:", box)

# Add small padding
pad = 20
cropped_logo = logo_img.crop((max(0, box[0]-pad), max(0, box[1]-pad), min(lw, box[2]+pad), min(lh, box[3]+pad)))
cropped_logo.save('public/pr-logo-cropped.jpg', quality=95)

# Also create a transparent PNG version if possible!
rgba = cropped_logo.convert("RGBA")
datas = rgba.getdata()
new_data = []
for item in datas:
    # Change background dark color to transparent if very close to bg_color
    diff = abs(item[0] - bg_color[0]) + abs(item[1] - bg_color[1]) + abs(item[2] - bg_color[2])
    if diff < 25:
        new_data.append((0, 0, 0, 0))
    elif diff < 45:
        # smooth anti-aliased edge
        alpha = int(255 * ((diff - 25) / 20))
        new_data.append((item[0], item[1], item[2], alpha))
    else:
        new_data.append(item)
rgba.putdata(new_data)
rgba.save('public/pr-logo-transparent.png', 'PNG')
print("Cropped logo and transparent logo saved!")
