import * as THREE from 'three';

class GameRenderer {
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer;

    constructor(canvas: HTMLCanvasElement) {
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);

        this.setupScene();
    }

    private setupScene() {
        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight.position.set(0, 10, 5);
        this.scene.add(directionalLight);

        // Field
        const fieldGeometry = new THREE.PlaneGeometry(100, 53.3);
        const fieldMaterial = new THREE.MeshBasicMaterial({ color: 0x0B6623 });
        const field = new THREE.Mesh(fieldGeometry, fieldMaterial);
        field.rotation.x = -Math.PI / 2; // Rotate the plane to be horizontal
        this.scene.add(field);

        // Adjust camera position
        this.camera.position.z = 30;
        this.camera.position.y = 20;
        this.camera.lookAt(0, 0, 0);
    }

    public render() {
        this.renderer.render(this.scene, this.camera);
    }

    public startRenderLoop() {
        const animate = () => {
            requestAnimationFrame(animate);
            this.render();
        };
        animate();
    }
}

export { GameRenderer };
