import * as THREE from 'three';

export function createBox3() {
    const geometry = new THREE.BoxGeometry(1, 2, 1);
    const material = new THREE.MeshNormalMaterial();

    return new THREE.Mesh(geometry, material);
}
