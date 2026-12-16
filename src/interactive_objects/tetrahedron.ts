import * as THREE from 'three';

export function createTetrahedron(radius = 0.5) {
    const geometry = new THREE.TetrahedronGeometry(radius, 0);
    const material = new THREE.MeshNormalMaterial({
        flatShading: true,
    });

    return new THREE.Mesh(geometry, material);
}
