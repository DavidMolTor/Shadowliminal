import * as THREE from 'three';

export function createTetrahedron(radius = 0.5) {
    const geometry = new THREE.TetrahedronGeometry(radius, 0);
    const material = new THREE.MeshStandardMaterial({
        flatShading: true,
        color: 0x0000ff,
    });

    return new THREE.Mesh(geometry, material);
}
