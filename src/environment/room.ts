import * as THREE from 'three';

export function createRoom() {
    const room = new THREE.Group();

    const width = 20;
    const height = 20;
    const depth = 20;

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(width, depth);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0xaaaaaa,
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    room.add(floor);

    // Walls
    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xaaaaaa,
    });
    const targetWallMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
    });
    const walls: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
        const isSideWall = i & 1;
        const geometry = new THREE.PlaneGeometry(isSideWall ? depth : width, height);
        const wall = new THREE.Mesh(geometry, i === 0 ? targetWallMaterial : wallMaterial);
        wall.rotation.y = (Math.PI / 2) * i;
        wall.position.y = height / 2;
        wall.translateZ(-(isSideWall ? width : depth) / 2);
        wall.receiveShadow = true;
        walls.push(wall);
    }
    room.add(...walls);

    // Ceiling
    const ceiling = new THREE.Mesh(
        new THREE.PlaneGeometry(width, depth),
        new THREE.MeshStandardMaterial({ color: 0xaaaaaa }),
    );
    ceiling.position.y = height;
    ceiling.rotation.x = Math.PI / 2;
    room.add(ceiling);

    return { room, targetWall: walls[0] };
}
