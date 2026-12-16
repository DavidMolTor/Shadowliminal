import * as THREE from 'three';

export function createSphere2(radius = 1) {
    const geometry = new THREE.SphereGeometry(radius, 24, 16);
    const material = new THREE.MeshNormalMaterial();

    return new THREE.Mesh(geometry, material);
}
