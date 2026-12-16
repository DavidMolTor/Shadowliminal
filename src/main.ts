import * as THREE from 'three';
import { createFirstPersonControls } from './controls';
import { createRoom } from './environment/room';
import { createLight } from './environment/lights';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(2.5, 1.65, 3.5);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const { room, targetWall } = createRoom();
scene.add(room);

const { lights, spotlight } = createLight(targetWall);
scene.add(lights);
camera.lookAt(spotlight.target.getWorldPosition(new THREE.Vector3()));

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
cube.position.y = geometry.parameters.height / 2;
cube.position.z = -2;
cube.castShadow = true;
scene.add(cube);

const updateMovement = createFirstPersonControls(camera, renderer.domElement, room);
const timer = new THREE.Timer();
timer.connect(document);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

function animate() {
    timer.update();
    updateMovement(timer.getDelta());
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);
