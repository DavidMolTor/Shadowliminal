import * as THREE from 'three';

export type InteractiveMesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

type Hovered = { mesh: InteractiveMesh; originalColor: THREE.Color };
type Held = { mesh: InteractiveMesh; distance: number; offset: THREE.Vector3 };

const HOVER_BRIGHTNESS = 0.25;
const ROTATION_SPEED = 0.005;

/**
 * This class handles basic object interaction, such as grabbing, moving, and rotating objects.
 */
export class Interaction {
    private readonly camera: THREE.PerspectiveCamera;
    private readonly interactables: InteractiveMesh[];

    private readonly cameraRotation = new THREE.Quaternion();
    private readonly cameraUp = new THREE.Vector3();
    private readonly cameraRight = new THREE.Vector3();

    private readonly raycaster = new THREE.Raycaster();
    private readonly middleOfScreen = new THREE.Vector2();
    private readonly direction = new THREE.Vector3();

    private hovered: Hovered | null = null;
    private held: Held | null = null;

    constructor(camera: THREE.PerspectiveCamera, interactables: InteractiveMesh[]) {
        this.camera = camera;
        this.interactables = interactables;
        window.addEventListener('mousedown', this.onMouseDown);
        window.addEventListener('mousemove', this.onMouseMove);
        window.addEventListener('contextmenu', this.onContextMenu);
    }

    /** Call once per frame, before rendering. */
    update(): void {
        this.updateHeld();
        this.updateHover();
    }

    /** Remove the event listener (e.g. when switching levels). */
    dispose(): void {
        window.removeEventListener('mousedown', this.onMouseDown);
        window.removeEventListener('mousemove', this.onMouseMove);
        window.removeEventListener('contextmenu', this.onContextMenu);
    }

    private pickInteractable(): THREE.Intersection<InteractiveMesh> | null {
        this.camera.updateMatrixWorld(); // make sure the ray uses the camera's current state
        this.raycaster.setFromCamera(this.middleOfScreen, this.camera);
        const hits = this.raycaster.intersectObjects<InteractiveMesh>(this.interactables, false);
        return hits.length > 0 ? hits[0] : null;
    }

    // arrow function so that `this` still refers to the class instance when the browser calls it
    private onMouseDown = (event: MouseEvent): void => {
        if (event.button !== 0) return; // left button only

        if (this.held) {
            this.held = null; // drop
            return;
        }

        const hit = this.pickInteractable();
        if (!hit) return;

        this.held = {
            mesh: hit.object,
            distance: hit.distance,
            // vector from the grabbed point to the object's center
            offset: new THREE.Vector3().subVectors(hit.object.position, hit.point),
        };
    };

    private onMouseMove = (event: MouseEvent): void => {
        if (!this.held || (event.buttons & 2) === 0) return;

        this.camera.getWorldQuaternion(this.cameraRotation);
        this.cameraUp.set(0, 1, 0).applyQuaternion(this.cameraRotation);
        this.cameraRight.set(1, 0, 0).applyQuaternion(this.cameraRotation);

        const { mesh } = this.held;
        mesh.rotateOnWorldAxis(this.cameraUp, event.movementX * ROTATION_SPEED);
        mesh.rotateOnWorldAxis(this.cameraRight, event.movementY * ROTATION_SPEED);
    };

    private onContextMenu = (event: MouseEvent): void => {
        if (this.held) event.preventDefault();
    };

    private updateHeld(): void {
        if (!this.held) return;
        this.camera.getWorldDirection(this.direction);
        // calculate updated object position
        this.held.mesh.position
            .copy(this.camera.position) // start from current player position
            .addScaledVector(this.direction, this.held.distance) // go *distance* units in the direction we're looking at
            .add(this.held.offset); // prevent object jumping to middle of screen when grabbed
        this.held.mesh.updateMatrixWorld();
    }

    private updateHover(): void {
        const hit = this.pickInteractable();
        const target = this.held ? this.held.mesh : hit?.object;
        if (target === this.hovered?.mesh) return; // nothing changed

        // un-highlight the previously hovered object
        if (this.hovered) {
            this.hovered.mesh.material.color.copy(this.hovered.originalColor);
            this.hovered = null;
        }
        // highlight the newly hovered one
        if (target) {
            const color = target.material.color;
            this.hovered = { mesh: target, originalColor: color.clone() };
            color.multiplyScalar(HOVER_BRIGHTNESS);
        }
    }
}
