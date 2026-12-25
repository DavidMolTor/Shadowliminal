import * as THREE from 'three';

export function createRing(radius = 0.5, thickness = 0.1) {
    const geometry = new THREE.TorusGeometry(radius, thickness, 16, 48);
    const material = new THREE.MeshStandardMaterial({
        color: 0xffffff
    });

    return new THREE.Mesh(geometry, material);
}