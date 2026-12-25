import * as THREE from 'three';

export function createMoon() {
    const shape = new THREE.Shape();

    shape.moveTo(0.2, 0.65); // Top tip

    // Outer curve, from the top tip to the bottom tip.
    shape.bezierCurveTo(-0.95, 0.75, -0.95, -0.75, 0.2, -0.65);

    // Inner curve, back to the top tip.
    shape.bezierCurveTo(-0.4, -0.4, -0.4, 0.4, 0.2, 0.65);
    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: 0.16,
        curveSegments: 24,
        bevelEnabled: false,
    });
    geometry.center();

    const material = new THREE.MeshStandardMaterial({
        color: 0x00ff88,
    });

    return new THREE.Mesh(geometry, material);
}