import * as THREE from 'three';

export function createBox1() {
    const geometry = new THREE.BoxGeometry(0.5, 0.5, 0.75);
    const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });

    return new THREE.Mesh(geometry, material);
}
