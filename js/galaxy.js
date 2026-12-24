
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createGalaxy(canvas) {
    const universe = document.querySelector("#universe");
    const messageLayer = document.querySelector(".message-buttons");

    // ESCENA
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        55,
        1,
        0.1,
        1000
    );

    camera.position.set(0, 15, 19);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    function resize() {
        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || window.innerHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }

    resize();
    window.addEventListener("resize", resize);

    // GALAXIA
    const galaxy = new THREE.Group();
    scene.add(galaxy);

    galaxy.scale.setScalar(1.8);
    galaxy.position.y = 1.5;

    const colors = [
        new THREE.Color("#ff35b5"),
        new THREE.Color("#d64bff"),
        new THREE.Color("#ffffff"),
        new THREE.Color("#ff91d5")
    ];

    const positions = [];
    const particleColors = [];

    const particleCount = 18000;
    const arms = 4;
    const radius = 9;

    for (let i = 0; i < particleCount; i++) {
        const arm = i % arms;

        const distance = Math.pow(Math.random(), 0.65) * radius;

        const angle =
            arm * (Math.PI * 2 / arms) +
            distance * 0.85 +
            (Math.random() - 0.5) * 0.55;

        const spread = (Math.random() - 0.5) *
            (0.2 + distance * 0.08);

        const x = Math.cos(angle) * distance + spread;
        const z = Math.sin(angle) * distance + spread;
        const y = (Math.random() - 0.5) *
            (0.3 + distance * 0.13);

        positions.push(x, y, z);

        const color =
            colors[Math.floor(Math.random() * colors.length)];

        particleColors.push(color.r, color.g, color.b);
    }

    const galaxyGeometry = new THREE.BufferGeometry();

    galaxyGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    galaxyGeometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(particleColors, 3)
    );

    const galaxyMaterial = new THREE.PointsMaterial({
        size: 0.09,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true
    });

    const galaxyParticles = new THREE.Points(
        galaxyGeometry,
        galaxyMaterial
    );

    galaxy.add(galaxyParticles);

    // ESTRELLAS
    const starPositions = [];

    for (let i = 0; i < 3000; i++) {
        starPositions.push(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 70,
            (Math.random() - 0.5) * 100
        );
    }

    const starGeometry = new THREE.BufferGeometry();

    starGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
        color: "#ffffff",
        size: 0.055,
        transparent: true,
        opacity: 0.8
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);

    // CORAZÓN 3D
    const heartShape = new THREE.Shape();

    heartShape.moveTo(0, 0.5);
    heartShape.bezierCurveTo(-0.5, 1.2, -1.6, 0.8, -1.4, -0.2);
    heartShape.bezierCurveTo(-1.2, -1.0, -0.3, -1.7, 0, -2);
    heartShape.bezierCurveTo(0.3, -1.7, 1.2, -1.0, 1.4, -0.2);
    heartShape.bezierCurveTo(1.6, 0.8, 0.5, 1.2, 0, 0.5);

    const heartGeometry = new THREE.ExtrudeGeometry(
        heartShape,
        {
            depth: 0.65,
            bevelEnabled: true,
            bevelSegments: 6,
            steps: 2,
            bevelSize: 0.12,
            bevelThickness: 0.12
        }
    );

    heartGeometry.center();

    const heartMaterial = new THREE.MeshStandardMaterial({
        color: "#ff168f",
        emissive: "#ff168f",
        emissiveIntensity: 1.8,
        metalness: 0.35,
        roughness: 0.25
    });

    const heart = new THREE.Mesh(
        heartGeometry,
        heartMaterial
    );

    heart.rotation.set(0, 0, 0);
    heart.scale.set(0.85, 0.85, 0.85);

    galaxy.add(heart);

    // ILUMINACIÓN
    const pinkLight = new THREE.PointLight("#ff35b5", 18, 15);
    pinkLight.position.set(0, 5, 3);
    scene.add(pinkLight);

    const whiteLight = new THREE.PointLight("#ffffff", 8, 15);
    whiteLight.position.set(2, 6, 4);
    scene.add(whiteLight);

    scene.add(new THREE.AmbientLight("#ffffff", 1.5));

    // ANILLO DEL CORAZÓN
    const haloGeometry = new THREE.TorusGeometry(
        2.3,
        0.025,
        12,
        120
    );

    const haloMaterial = new THREE.MeshBasicMaterial({
        color: "#ff75ce",
        transparent: true,
        opacity: 0.8
    });

    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    halo.rotation.x = Math.PI / 2;
    galaxy.add(halo);

    // ARRASTRAR GALAXIA
    let isDragging = false;

    let previousX = 0;
    let previousY = 0;

    let targetRotationX = 0;
    let targetRotationY = 0;

    universe.addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;

        isDragging = true;

        previousX = event.clientX;
        previousY = event.clientY;

        universe.setPointerCapture(event.pointerId);
    });

    universe.addEventListener("pointermove", event => {
        if (!isDragging) return;

        const deltaX = event.clientX - previousX;
        const deltaY = event.clientY - previousY;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;

        previousX = event.clientX;
        previousY = event.clientY;
    });

    function stopDragging() {
        isDragging = false;
    }

    universe.addEventListener("pointerup", stopDragging);
    universe.addEventListener("pointercancel", stopDragging);

    // CARTAS Y TEXTOS
    const cards = [
        ...document.querySelectorAll(".message-button")
    ];

    const labels = [
        ...document.querySelectorAll(".orbit-labels span")
    ];

    function updateCards(time) {
        if (!messageLayer) return;

        const layerRect = messageLayer.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();

        galaxy.updateMatrixWorld(true);

        // CARTAS ORBITALES
        cards.forEach((card, index) => {
            const distance =
                5.8 + Math.sin(time * 0.55 + index * 2.1) * 1.1;

            const angle =
                index * (Math.PI * 2 / 3) +
                distance * 0.85 +
                time * 0.08;

            const position = new THREE.Vector3(
                Math.cos(angle) * distance,
                Math.sin(angle * 2) * 0.35,
                Math.sin(angle) * distance
            );

            position.applyMatrix4(galaxy.matrixWorld);
            position.project(camera);

            const x =
                canvasRect.left - layerRect.left +
                (position.x + 1) * 0.5 * canvasRect.width;

            const y =
                canvasRect.top - layerRect.top +
                (1 - position.y) * 0.5 * canvasRect.height;

            const visible =
                position.z > -1 && position.z < 1;

            card.style.display = visible ? "block" : "none";

            if (!visible) return;

            const depth = 1 - position.z;
            const scale = 0.65 + depth * 0.08;

            card.style.left = `${x}px`;
            card.style.top = `${y}px`;

            card.style.transform =
                `translate(-50%, -50%) scale(${scale})`;

            card.style.zIndex = String(Math.round(depth * 100));
            card.style.opacity = Math.max(0.55, Math.min(1, depth));
        });

        // TEXTOS ORBITALES
        labels.forEach((label, index) => {
            const distance = 7.5;

            const angle =
                index * (Math.PI * 2 / labels.length) +
                time * 0.08;

            const position = new THREE.Vector3(
                Math.cos(angle) * distance,
                Math.sin(angle * 2) * 0.35,
                Math.sin(angle) * distance
            );

            position.applyMatrix4(galaxy.matrixWorld);
            position.project(camera);

            const x =
                canvasRect.left - layerRect.left +
                (position.x + 1) * 0.5 * canvasRect.width;

            const y =
                canvasRect.top - layerRect.top +
                (1 - position.y) * 0.5 * canvasRect.height;

            const visible =
                position.z > -1 && position.z < 1;

            label.style.display = visible ? "block" : "none";

            if (!visible) return;

            const depth = 1 - position.z;
            const scale = 0.65 + depth * 0.08;

            label.style.left = `${x}px`;
            label.style.top = `${y}px`;

            label.style.transform =
                `translate(-50%, -50%) scale(${scale})`;

            label.style.zIndex = String(Math.round(depth * 100));
            label.style.opacity = Math.max(0.4, Math.min(1, depth));
        });
    }

    // ANIMACIÓN
    const clock = new THREE.Clock();

    function animate() {
        const time = clock.getElapsedTime();

        if (!isDragging) {
            targetRotationY += 0.0015;
        }

        galaxy.rotation.x +=
            (targetRotationX - galaxy.rotation.x) * 0.08;

        galaxy.rotation.y +=
            (targetRotationY - galaxy.rotation.y) * 0.08;

        const pulse = 1 + Math.sin(time * 2.5) * 0.055;

        heart.scale.set(
            0.85 * pulse,
            0.85 * pulse,
            0.85 * pulse
        );

        halo.rotation.z += 0.006;
        stars.rotation.y += 0.0001;

        updateCards(time);

        renderer.render(scene, camera);

        requestAnimationFrame(animate);
    }

    animate();

    // LIMPIEZA
    return () => {
        window.removeEventListener("resize", resize);

        renderer.dispose();

        galaxyGeometry.dispose();
        galaxyMaterial.dispose();

        heartGeometry.dispose();
        heartMaterial.dispose();

        starGeometry.dispose();
        starMaterial.dispose();

        haloGeometry.dispose();
        haloMaterial.dispose();
    };
}
