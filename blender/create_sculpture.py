"""Create a calm, premium tech sculpture for the portfolio hero.
Run with Blender 4.x: blender --background --python create_sculpture.py
Exports ../public/engineering-sculpture.glb and saves engineering-sculpture.blend.
"""
import bpy, math
from mathutils import Vector
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent / "public"
OUT.mkdir(exist_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.materials,):
    pass

def mat(name, color, metallic=0.0, rough=.3, transmission=0.0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    bs=m.node_tree.nodes.get('Principled BSDF'); bs.inputs['Base Color'].default_value=(*color,1)
    bs.inputs['Metallic'].default_value=metallic; bs.inputs['Roughness'].default_value=rough
    bs.inputs['Transmission'].default_value=transmission
    return m
steel=mat('Brushed platinum',(0.56,.59,.58),.82,.24)
bronze=mat('Soft champagne bronze',(.52,.31,.16),.78,.23)
glass=mat('Optical glass',(.72,.83,.84),.12,.08,.82)
ink=mat('Graphite ceramic',(.075,.085,.08),.62,.26)

def smooth(obj):
    if obj.type=='MESH':
        for p in obj.data.polygons: p.use_smooth=True
    return obj

def torus(name, major, minor, loc, rot, material):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=128, minor_segments=20, location=loc, rotation=rot)
    o=bpy.context.object; o.name=name; o.data.materials.append(material); return smooth(o)

# Central layered, beveled processor tile
bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,0))
core=bpy.context.object; core.name='Floating ceramic processor'; core.dimensions=(1.65,1.35,.24)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
bev=core.modifiers.new('Soft precision edges','BEVEL'); bev.width=.13; bev.segments=8
core.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL'); core.data.materials.append(ink)
core.rotation_euler=(math.radians(8),math.radians(-12),math.radians(-18))
# Fine metallic plate above the core
bpy.ops.mesh.primitive_cube_add(size=1, location=(0,0,.17))
plate=bpy.context.object; plate.name='Satin metal top plate'; plate.dimensions=(1.48,1.18,.055)
bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
b=plate.modifiers.new('Machined radius','BEVEL'); b.width=.09; b.segments=8
plate.modifiers.new('Normals','WEIGHTED_NORMAL'); plate.data.materials.append(steel)
plate.rotation_euler=core.rotation_euler
# Three orbital rings
r1=torus('Outer orbital band',1.42,.085,(0,0,0),(math.radians(68),math.radians(12),math.radians(-18)),steel)
r2=torus('Fine bronze orbit',1.62,.018,(0,0,.04),(math.radians(18),math.radians(72),math.radians(22)),bronze)
r3=torus('Glass orbit',1.78,.025,(0,0,-.02),(math.radians(82),math.radians(-24),math.radians(50)),glass)
# Glass sphere and bronze satellites
bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=.34, location=(-1.0,.22,.35))
sphere=bpy.context.object; sphere.name='Optical glass node'; sphere.data.materials.append(glass); smooth(sphere)
for loc in ((1.18,.7,.32),(-.95,-.8,-.25)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.095, location=loc)
    o=bpy.context.object; o.name='Bronze orbital node'; o.data.materials.append(bronze); smooth(o)
# Group all visible objects under a rotating root
root=bpy.data.objects.new('Sculpture animation root',None); bpy.context.collection.objects.link(root)
for o in list(bpy.context.scene.objects):
    if o != root: o.parent=root
root.rotation_euler=(0,0,0); root.keyframe_insert(data_path='rotation_euler',frame=1)
root.rotation_euler=(0,0,math.radians(12)); root.keyframe_insert(data_path='rotation_euler',frame=121)
for fc in root.animation_data.action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation='SINE'
    fc.modifiers.new('CYCLES')
scene=bpy.context.scene; scene.frame_start=1; scene.frame_end=120; scene.render.fps=30
# camera and studio lighting
bpy.ops.object.camera_add(location=(4.3,-5.7,3.8)); cam=bpy.context.object; cam.name='Studio camera'
target=Vector((0,0,0)); cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler(); cam.data.lens=55; scene.camera=cam

def area(name, loc, power, size, color):
    bpy.ops.object.light_add(type='AREA', location=loc); l=bpy.context.object; l.name=name; l.data.energy=power; l.data.shape='DISK'; l.data.size=size; l.data.color=color; l.rotation_euler=(Vector((0,0,0))-l.location).to_track_quat('-Z','Y').to_euler()
area('Large softbox', (1,-3,4), 850, 5, (1.0,.91,.8))
area('Cool fill', (-4,-1,1.5), 600, 4, (.78,.86,1.0))
area('Warm rim', (2,3,2.5), 1000, 3, (1.0,.68,.42))
scene.render.engine='BLENDER_EEVEE_NEXT'; scene.render.resolution_x=1200; scene.render.resolution_y=900; scene.render.resolution_percentage=100
scene.world.color=(.8,.8,.8)
# Set viewport and save
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'engineering-sculpture.blend'))
bpy.ops.export_scene.gltf(filepath=str(OUT/'engineering-sculpture.glb'), export_format='GLB', export_animations=True)
print('Exported:', OUT/'engineering-sculpture.glb')
