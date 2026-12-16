import * as THREE from 'three';

export function createBox2() {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshNormalMaterial();

    return new THREE.Mesh(geometry, material);
}
