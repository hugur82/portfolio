"""Create three individual champagne-bronze timeline spheres for the portfolio.
Run from this folder with Blender 4.x:
  blender --background --python create_journey_spheres.py
Exports public/journey-spheres.glb .
"""
import bpy
from mathutils import Vector
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "public"
OUT.mkdir(exist_ok=True)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)

mat = bpy.data.materials.new("Champagne bronze | polished")
mat.diffuse_color = (0.48, 0.29, 0.16, 1)
mat.use_nodes = True
bsdf = mat.node_tree.nodes.get("Principled BSDF")
bsdf.inputs["Base Color"].default_value = (0.48, 0.29, 0.16, 1)
bsdf.inputs["Metallic"].default_value = 0.82
bsdf.inputs["Roughness"].default_value = 0.2

for index, x in enumerate((-1.5, 0.0, 1.5), start=1):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=64, radius=0.52, location=(x, 0, 0))
    sphere = bpy.context.object
    sphere.name = f"Journey sphere {index:02d}"
    sphere.data.materials.append(mat)
    for face in sphere.data.polygons:
        face.use_smooth = True
    bevel = sphere.modifiers.new("Micro surface polish", "WEIGHTED_NORMAL")
    sphere.rotation_euler[1] = 0.08 * (index - 2)

# Studio lighting for the metallic material and reflections
bpy.ops.object.camera_add(location=(0, -5.8, 2.2))
cam = bpy.context.object
cam.rotation_euler = (1.25, 0, 0)
cam.data.lens = 58
bpy.context.scene.camera = cam
for loc, power, size, color in [((0, -3, 4), 900, 4.0, (1.0, .9, .78)), ((-3, -1, 1), 550, 3.0, (.78, .84, 1.0)), ((3, 2, 2), 750, 2.5, (1.0, .72, .48))]:
    bpy.ops.object.light_add(type="AREA", location=loc)
    light = bpy.context.object
    light.data.energy = power
    light.data.shape = "DISK"
    light.data.size = size
    light.data.color = color
    light.rotation_euler = (Vector((0, 0, 0)) - light.location).to_track_quat("-Z", "Y").to_euler()
scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE_NEXT"
scene.render.resolution_x = 1200
scene.render.resolution_y = 500
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.world.color = (.8, .8, .8)
# Export only the three sphere meshes; keep camera and lights out of the GLB.
for obj in list(scene.objects):
    if obj.type not in {"MESH"}:
        bpy.data.objects.remove(obj, do_unlink=True)
bpy.ops.object.select_all(action="DESELECT")
for obj in scene.objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = next(iter(scene.objects))
bpy.ops.export_scene.gltf(filepath=str(OUT / "journey-spheres.glb"), export_format="GLB", use_selection=True)
print(f"Exported {OUT / 'journey-spheres.glb'}")
