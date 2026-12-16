import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

// Walking and pointer lock adapted from the Three.js r187 example.
// https://github.com/mrdoob/three.js/blob/r187/examples/misc_controls_pointerlock.html
export function createFirstPersonControls(
    camera: THREE.PerspectiveCamera,
    canvas: HTMLCanvasElement,
    room: THREE.Group,
) {
    const controls = new PointerLockControls(camera, canvas);
    const keys = new Set<string>();
    const velocity = new THREE.Vector3();
    const direction = new THREE.Vector3();
    const damping = 10;
    const acceleration = 100;
    const bounds = new THREE.Box3().setFromObject(room).expandByScalar(-0.25);

    function stopMovement() {
        keys.clear();
        velocity.set(0, 0, 0);
    }

    canvas.addEventListener('click', () => {
        if (!controls.isLocked) controls.lock();
    });
    controls.addEventListener('unlock', stopMovement);

    window.addEventListener('keydown', (event) => {
        if (!controls.isLocked) return;
        if (event.code === 'Escape') {
            controls.unlock();
            return;
        }
        keys.add(event.code);
    });
    window.addEventListener('keyup', (event) => keys.delete(event.code));
    window.addEventListener('blur', stopMovement);

    return function updateMovement(deltaSeconds: number) {
        if (!controls.isLocked) return;

        // Damping
        const delta = Math.min(deltaSeconds, 1 / damping);
        velocity.x -= velocity.x * damping * delta;
        velocity.z -= velocity.z * damping * delta;

        const moveForward = keys.has('KeyW') || keys.has('ArrowUp');
        const moveBackward = keys.has('KeyS') || keys.has('ArrowDown');
        const moveLeft = keys.has('KeyA') || keys.has('ArrowLeft');
        const moveRight = keys.has('KeyD') || keys.has('ArrowRight');

        direction.z = Number(moveForward) - Number(moveBackward);
        direction.x = Number(moveRight) - Number(moveLeft);
        direction.normalize();

        velocity.z -= direction.z * acceleration * delta;
        velocity.x -= direction.x * acceleration * delta;

        controls.moveRight(-velocity.x * delta);
        controls.moveForward(-velocity.z * delta);
        camera.position.clamp(bounds.min, bounds.max);
    };
}
