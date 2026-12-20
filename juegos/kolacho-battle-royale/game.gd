extends Node3D

var player: CharacterBody3D
var enemy: CharacterBody3D
var move_touch := Vector2.ZERO
var joystick_origin := Vector2.ZERO
var joystick_active := false
var hp := 100
var enemy_hp := 100
var hud: Label
var joystick_base: ColorRect
var joystick_knob: ColorRect

func _ready() -> void:
	_build_world()
	_build_player()
	_build_enemy()
	_build_ui()

func _build_world() -> void:
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_SKY
	e.sky = Sky.new()
	e.sky.sky_material = ProceduralSkyMaterial.new()
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.72, 0.78, 0.82)
	e.ambient_light_energy = 0.8
	env.environment = e
	add_child(env)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-48, -32, 0)
	sun.light_energy = 1.4
	add_child(sun)
	_box("Suelo", Vector3(0,-0.6,0), Vector3(90,1,90), Color(0.19,0.34,0.19))
	for i in range(24):
		var x := randf_range(-38,38)
		var z := randf_range(-38,38)
		if Vector2(x,z).length() < 8: continue
		_box("Roca", Vector3(x,0.0,z), Vector3(randf_range(1,3),randf_range(1,2),randf_range(1,3)), Color(0.34,0.37,0.34))
	for i in range(18):
		var x := randf_range(-34,34)
		var z := randf_range(-34,34)
		if Vector2(x,z).length() < 10: continue
		_tree(Vector3(x,0,z))
	_box("Refugio", Vector3(9,1.4,-8), Vector3(7,2.8,6), Color(0.42,0.39,0.31))
	_box("Techo", Vector3(9,3,-8), Vector3(7.5,0.35,6.5), Color(0.19,0.22,0.20))
	_box("Muro", Vector3(-10,1.3,-5), Vector3(8,2.6,0.5), Color(0.47,0.45,0.38))

func _box(n: String, pos: Vector3, size: Vector3, color: Color) -> void:
	var body := StaticBody3D.new()
	body.name = n
	body.position = pos
	var mesh := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = size
	mesh.mesh = box
	var mat := StandardMaterial3D.new()
	mat.albedo_color = color
	mat.roughness = 0.9
	mesh.material_override = mat
	body.add_child(mesh)
	var shape := CollisionShape3D.new()
	var s := BoxShape3D.new()
	s.size = size
	shape.shape = s
	body.add_child(shape)
	add_child(body)

func _tree(pos: Vector3) -> void:
	var trunk := MeshInstance3D.new()
	var tm := CylinderMesh.new()
	tm.top_radius = 0.18
	tm.bottom_radius = 0.28
	tm.height = 2.0
	trunk.mesh = tm
	trunk.position = pos + Vector3(0,1,0)
	var bark := StandardMaterial3D.new()
	bark.albedo_color = Color(0.28,0.18,0.1)
	trunk.material_override = bark
	add_child(trunk)
	var crown := MeshInstance3D.new()
	var sm := SphereMesh.new()
	sm.radius = 1.35
	sm.height = 2.5
	crown.mesh = sm
	crown.position = pos + Vector3(0,2.6,0)
	var leaves := StandardMaterial3D.new()
	leaves.albedo_color = Color(0.12,0.29,0.14)
	crown.material_override = leaves
	add_child(crown)

func _make_actor(col: Color, pos: Vector3) -> CharacterBody3D:
	var actor := CharacterBody3D.new()
	actor.position = pos
	var mesh := MeshInstance3D.new()
	var capsule := CapsuleMesh.new()
	capsule.radius = 0.42
	capsule.height = 1.8
	mesh.mesh = capsule
	mesh.position.y = 0.9
	var mat := StandardMaterial3D.new()
	mat.albedo_color = col
	mesh.material_override = mat
	actor.add_child(mesh)
	var shape := CollisionShape3D.new()
	var cs := CapsuleShape3D.new()
	cs.radius = 0.42
	cs.height = 1.8
	shape.shape = cs
	shape.position.y = 0.9
	actor.add_child(shape)
	add_child(actor)
	return actor

func _build_player() -> void:
	player = _make_actor(Color(0.12,0.31,0.48), Vector3(0,0,5))
	var pivot := Node3D.new()
	pivot.position = Vector3(0,1.45,0)
	player.add_child(pivot)
	var cam := Camera3D.new()
	cam.position = Vector3(0,3.2,6.8)
	cam.rotation_degrees.x = -17
	pivot.add_child(cam)
	cam.current = true

func _build_enemy() -> void:
	enemy = _make_actor(Color(0.55,0.19,0.12), Vector3(0,0,-12))

func _build_ui() -> void:
	var layer := CanvasLayer.new()
	add_child(layer)
	hud = Label.new()
	hud.position = Vector2(24,20)
	hud.add_theme_font_size_override("font_size",24)
	hud.add_theme_color_override("font_color",Color.WHITE)
	layer.add_child(hud)
	joystick_base = ColorRect.new()
	joystick_base.color = Color(0.1,0.1,0.1,0.35)
	joystick_base.size = Vector2(150,150)
	joystick_base.position = Vector2(35, get_viewport().get_visible_rect().size.y - 190)
	layer.add_child(joystick_base)
	joystick_knob = ColorRect.new()
	joystick_knob.color = Color(0.85,0.9,1,0.75)
	joystick_knob.size = Vector2(62,62)
	joystick_knob.position = joystick_base.position + Vector2(44,44)
	layer.add_child(joystick_knob)
	var shoot := Button.new()
	shoot.text = "DISPARAR"
	shoot.position = Vector2(get_viewport().get_visible_rect().size.x - 170, get_viewport().get_visible_rect().size.y - 125)
	shoot.size = Vector2(135,70)
	shoot.add_theme_font_size_override("font_size",20)
	shoot.pressed.connect(_shoot)
	layer.add_child(shoot)
	var jump := Button.new()
	jump.text = "SALTAR"
	jump.position = Vector2(get_viewport().get_visible_rect().size.x - 170, get_viewport().get_visible_rect().size.y - 210)
	jump.size = Vector2(110,58)
	jump.pressed.connect(_jump)
	layer.add_child(jump)

func _jump() -> void:
	if player.is_on_floor():
		player.velocity.y = 6.5

func _input(event: InputEvent) -> void:
	if event is InputEventScreenTouch:
		if event.pressed and event.position.x < get_viewport().get_visible_rect().size.x * 0.48:
			joystick_active = true
			joystick_origin = joystick_base.position + joystick_base.size * 0.5
			_update_stick(event.position)
		elif not event.pressed:
			joystick_active = false
			move_touch = Vector2.ZERO
			joystick_knob.position = joystick_base.position + Vector2(44,44)
	elif event is InputEventScreenDrag and joystick_active:
		_update_stick(event.position)
	elif event is InputEventMouseButton:
		if event.pressed and event.position.x < get_viewport().get_visible_rect().size.x * 0.48:
			joystick_active = true
			joystick_origin = joystick_base.position + joystick_base.size * 0.5
			_update_stick(event.position)
		elif not event.pressed:
			joystick_active = false
			move_touch = Vector2.ZERO
	elif event is InputEventMouseMotion and joystick_active:
		_update_stick(event.position)

func _update_stick(p: Vector2) -> void:
	var delta := p - joystick_origin
	if delta.length() > 55:
		delta = delta.normalized() * 55
	move_touch = delta / 55.0
	joystick_knob.position = joystick_origin + delta - joystick_knob.size * 0.5

func _physics_process(delta: float) -> void:
	if player == null: return
	var input_vec := move_touch
	if Input.is_key_pressed(KEY_W): input_vec.y -= 1
	if Input.is_key_pressed(KEY_S): input_vec.y += 1
	if Input.is_key_pressed(KEY_A): input_vec.x -= 1
	if Input.is_key_pressed(KEY_D): input_vec.x += 1
	var direction := Vector3(input_vec.x,0,input_vec.y).normalized()
	if direction.length() > 0.05:
		player.velocity.x = direction.x * 6.0
		player.velocity.z = direction.z * 6.0
		player.look_at(player.global_position + Vector3(direction.x,0,direction.z), Vector3.UP)
	else:
		player.velocity.x = move_toward(player.velocity.x,0,18*delta)
		player.velocity.z = move_toward(player.velocity.z,0,18*delta)
	player.velocity.y -= 18.0 * delta
	player.move_and_slide()
	if enemy and is_instance_valid(enemy):
		var to_player := player.global_position - enemy.global_position
		if to_player.length() > 2.1:
			var d := to_player.normalized()
			enemy.velocity.x = d.x * 2.1
			enemy.velocity.z = d.z * 2.1
			enemy.look_at(enemy.global_position + Vector3(d.x,0,d.z),Vector3.UP)
		else:
			enemy.velocity.x = 0
			enemy.velocity.z = 0
		enemy.velocity.y -= 18*delta
		enemy.move_and_slide()
	hud.text = "KOLACHO BATTLE ROYALE   |   VIDA: %d   |   ENEMIGO: %d" % [hp, enemy_hp]

func _shoot() -> void:
	if enemy and is_instance_valid(enemy):
		if player.global_position.distance_to(enemy.global_position) < 22:
			enemy_hp -= 25
			if enemy_hp <= 0:
				enemy.queue_free()
				enemy = null
				hud.text = "¡OBJETIVO SUPERADO!"
