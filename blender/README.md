# Journey spheres — Blender source

The three champagne-bronze timeline spheres are defined in `create_journey_spheres.py`.

With Blender 4.x installed, run:

```bash
blender --background --python create_journey_spheres.py
```

The script exports `public/journey-spheres.glb`. The current timeline also has a CSS metallic-sphere fallback so the portfolio remains usable before the optional GLB is generated.
