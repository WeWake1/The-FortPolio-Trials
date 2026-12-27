"""Quick look at the model: blender -b guitar.blend -P preview.py -- <view> <out.png> [WxH]"""
import sys, math, bpy
from mathutils import Vector
view, out, *rest = sys.argv[sys.argv.index("--") + 1:]
w, h = map(int, (rest[0] if rest else "1400x620").split("x"))
sc = bpy.context.scene
bpy.data.collections["Whole"].hide_render = view not in ("front", "body", "head", "hard", "back")
if view in ("front", "body", "head", "hard", "back"):
    for o in bpy.data.collections["Guitar"].objects:
        if o.name.startswith(("body_", "guard_")): o.hide_render = True
views = dict(front=((3.6, 0, 26), (3.6, 0, 0), 24), body=((-1.5, -5.5, 8.5), (.9, -.1, 0), 34), head=((8.2, -2.6, 4.2), (7.55, 0, 0), 34),
             hard=((-.4, -3.4, 3.4), (.45, -.45, 0), 34), back=((.5, 5, -9), (1.2, 0, 0), 34), cut=((-1.5, -5.5, 8.5), (.9, -.1, 0), 34))
eye, tgt, fov = views[view]
cam = bpy.data.objects.new("c", bpy.data.cameras.new("c")); sc.collection.objects.link(cam); sc.camera = cam
cam.location = eye; cam.data.angle = math.radians(fov)
d = Vector(tgt) - Vector(eye); cam.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
wd = bpy.data.worlds.new("w"); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes["Background"].inputs[0].default_value = (.55, .62, .68, 1); wd.node_tree.nodes["Background"].inputs[1].default_value = .55
for loc, e, sz in (((-4, 5, 9), 900, 4), ((8, -6, 7), 420, 5), ((2, 9, -6), 500, 6)):
    l = bpy.data.lights.new("a", "AREA"); l.energy = e; l.size = sz; o = bpy.data.objects.new("a", l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector((1.5, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
if view == "cut":
    import random; random.seed(3)
    for o in bpy.data.collections["Guitar"].objects:
        o.location = Vector(o.location) * 1.0 + (Vector(o.location) - Vector((.9, 0, -.2))) * (.22 if o.name.startswith("body_") else .3) + Vector((0, 0, 0 if o.name.startswith("body_") else .9))
sc.render.engine = "BLENDER_EEVEE"; sc.eevee.taa_render_samples = 24
sc.render.resolution_x, sc.render.resolution_y = w, h; sc.view_settings.view_transform = "AgX"
sc.render.filepath = out; bpy.ops.render.render(write_still=True)
