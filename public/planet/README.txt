Textures used by the 3D Earth (components/PlanetScene.tsx):

  earth-day-2k.jpg / earth-day-1k.jpg        daytime colour map (desktop / mobile)
  earth-night-2k.webp / earth-night-1k.webp  city lights (black everywhere except lights)
  earth-clouds-1k.webp / earth-clouds-512.webp  cloud shapes (transparent alpha)

Source: three.js examples (github.com/mrdoob/three.js, examples/textures/planets), resized and re-encoded.
LICENCE UNVERIFIED: see ../../ASSET-LICENSES.md for status and documented alternatives.
To replace them with NASA Visible Earth images, keep the same file names.

The original GLB planet from the design brief (planet.glb, planet-lights.glb, planet-clouds.png)
was not reachable when this was built. To use it: put the three files in this folder and set
USE_ORIGINAL_GLB = true at the top of components/PlanetScene.tsx.
