import * as THREE from 'three';
import { createFirstPersonControls } from './controls';
import { createRoom } from './environment/room';
import { createLight } from './environment/lights';
import { Interaction, type InteractiveMesh } from './interaction';
import {
    createBox1,
    createSphere1,
    createCylinder,
    createTetrahedron,
    createMoon
} from './interactive_objects';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(2.5, 1.65, 3.5);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const { room, targetWall } = createRoom();
scene.add(room);

const { lights, spotlight } = createLight(targetWall);
scene.add(lights);
camera.lookAt(spotlight.target.getWorldPosition(new THREE.Vector3()));

const interactables: InteractiveMesh[] = [];

const box1 = createBox1();
box1.position.set(0, 0.5, 0);
box1.castShadow = true;
interactables.push(box1);

const sphere1 = createSphere1();
sphere1.position.set(2, 2, 0);
sphere1.castShadow = true;
interactables.push(sphere1);

const cylinder = createCylinder();
cylinder.position.set(5, 0, 0);
cylinder.castShadow = true;
interactables.push(cylinder);

const tetrahedron = createTetrahedron();
tetrahedron.position.set(8, 2, 0);
tetrahedron.castShadow = true;
interactables.push(tetrahedron);

const moon = createMoon();
moon.position.set(6, 2, 0);
moon.castShadow = true;
interactables.push(moon);

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
cube.position.y = geometry.parameters.height / 2;
cube.position.z = -2;
cube.castShadow = true;
interactables.push(cube);

scene.add(...interactables);

// movement setup
const updateMovement = createFirstPersonControls(camera, renderer.domElement, room);
const timer = new THREE.Timer();
timer.connect(document);

// object manipulation setup
const interaction = new Interaction(camera, interactables);

function animate() {
    timer.update();
    updateMovement(timer.getDelta());
    interaction.update();
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
