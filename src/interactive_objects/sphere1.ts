import * as THREE from 'three';

export function createSphere1(radius = 0.5) {
    const geometry = new THREE.SphereGeometry(radius, 24, 16);
    const material = new THREE.MeshStandardMaterial({ color: 0x00ffff });

    return new THREE.Mesh(geometry, material);
}
