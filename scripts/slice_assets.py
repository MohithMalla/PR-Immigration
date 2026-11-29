from PIL import Image
import os

img = Image.open('public/reference-mockup.jpg')
w, h = img.size

# 1. About section traveler photo
# In a 682x1024 image:
# Airport photo box is around x: 15 to 280, y: 470 to 612
about_traveler = img.crop((15, 470, 280, 612))
about_traveler.save('public/about-traveler.jpg', quality=95)

# 2. Hero globe and landmarks illustration
# Hero globe and landmarks: x: 340 to 682, y: 55 to 315
hero_graphic = img.crop((340, 55, 682, 315))
hero_graphic.save('public/hero-landmarks-globe.jpg', quality=95)

# 3. Testimonial Avatars
# In the testimonials row (y ~ 730 to 785):
# Testimonial 1 avatar (Anjali): around x: 30 to 75, y: 735 to 780
test_1 = img.crop((32, 735, 74, 780))
test_1.save('public/avatar-anjali.jpg', quality=95)

# Testimonial 2 avatar (Rohit): around x: 250 to 295, y: 735 to 780
test_2 = img.crop((250, 735, 294, 780))
test_2.save('public/avatar-rohit.jpg', quality=95)

# Testimonial 3 avatar (Sneha): around x: 470 to 515, y: 735 to 780
test_3 = img.crop((468, 735, 510, 780))
test_3.save('public/avatar-sneha.jpg', quality=95)

# 4. CTA Skyline banner strip
cta_strip = img.crop((15, 825, 667, 880))
cta_strip.save('public/cta-banner-bg.jpg', quality=95)

print("Sliced assets successfully generated!")
