import * as THREE from 'three';

export function createLight(targetWall: THREE.Mesh) {
    const lights = new THREE.Group();

    const room_light = new THREE.HemisphereLight(0xffffff, 0x888888, 1.5);
    lights.add(room_light);

    const spotlight = new THREE.SpotLight(0xffffff, 50);
    spotlight.decay = 1;
    spotlight.position.set(0, 0.5, 10);
    spotlight.target.position.y = 1 - targetWall.position.y;
    targetWall.add(spotlight.target);
    spotlight.angle = Math.PI / 6;
    spotlight.penumbra = 0.3;
    spotlight.castShadow = true;
    spotlight.shadow.mapSize.set(1024, 1024);
    lights.add(spotlight);

    return { lights, spotlight };
}
