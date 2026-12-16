import * as THREE from 'three';

export function createCylinder(radius = 0.5, height = 1) {
    const geometry = new THREE.CylinderGeometry(radius, radius, height, 24);
    const material = new THREE.MeshNormalMaterial();

    return new THREE.Mesh(geometry, material);
}
