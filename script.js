// CDN Load with Error Handling
let threeLoaded = false;
let gsapLoaded = false;

const threeScript = document.createElement('script');
threeScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r150/three.min.js';
threeScript.onload = () => { 
    threeLoaded = true; 
    if (gsapLoaded) initAll3D(); 
};
threeScript.onerror = () => {
    console.error('Three.js gagal load - Fallback aktif');
    document.querySelectorAll('.fallback-3d').forEach(el => el.style.display = 'flex');
};
document.head.appendChild(threeScript);

const gsapScript = document.createElement('script');
gsapScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
gsapScript.onload = () => { 
    gsapLoaded = true; 
    if (threeLoaded) initAll3D(); 
};
document.head.appendChild(gsapScript);

// Particles.js for Sparks Petir (Efek Hover & Hero)
const particlesScript = document.createElement('script');
particlesScript.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
particlesScript.onload = () => {
    if (document.getElementById('particles-js')) {
        particlesJS('particles-js', {
            particles: {
                number: { value: 50, density: { enable: true, value_area: 800 } },
                color: { value: ['#007bff', '#ff0000'] },
                shape: { type: 'circle' },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: false },
                move: { enable: true, speed: 2, direction: 'none', random: true, out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'canvas',
                events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } },
                modes: { repulse: { distance: 100, duration: 0.4 } }
            },
            retina_detect: true
        });
    }
};
document.head.appendChild(particlesScript);

// Navigasi dengan Scroll Fix (Smooth ke Atas)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Mobile Menu Toggle
    document.querySelector('.md\\:hidden')?.addEventListener('click', toggleMobileMenu);
});

// Function Mobile Menu
function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show/Hide Scroll Button
window.addEventListener('scroll', () => {
    const btn = document.getElementById('scroll-top');
    btn.classList.toggle('visible', window.scrollY > 300);
});

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    body.dataset.theme = body.dataset.theme === 'light' ? 'dark' : 'light';
}
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

// Init All 3D
function initAll3D() {
    initHero3D();
    initTimeline3D();
    initInfografis3D();
    initTour3D();
    initGrid3D();
    initMap3D();
}

// 3D Hero Globe (Interaktif dengan Pin Batang)
function initHero3D() {
    const container = document.getElementById('three-hero');
    const fallback = container.querySelector('.fallback-3d') || createFallback(container, 'Loading Globe 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        renderer.domElement.style.position = 'absolute';
        renderer.domElement.style.pointerEvents = 'none'; // Biar scroll lewat
        container.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(2, 32, 32);
        const material = new THREE.MeshBasicMaterial({ color: 0x007bff, wireframe: true });
        const globe = new THREE.Mesh(geometry, material);
        scene.add(globe);

        // Pin Lokasi Batang (I-Long 109.7, Lat -6.9 approx)
        const pinGeo = new THREE.ConeGeometry(0.1, 0.3, 8);
        const pinMat = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(0.8, 0.5, 2);
        scene.add(pin);

        const light = new THREE.AmbientLight(0xffffff, 0.8);
        scene.add(light);

        function animate() {
            requestAnimationFrame(animate);
            globe.rotation.y += 0.005;
            pin.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();

        fallback.style.display = 'none';
        window.addEventListener('resize', () => {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        });
    } catch (e) {
        console.error('3D Hero Error:', e);
        fallback.style.display = 'flex';
    }
}

// Fungsi Fallback
function createFallback(container, text) {
    const fallback = document.createElement('div');
    fallback.className = 'fallback-3d';
    fallback.textContent = text;
    container.appendChild(fallback);
    return fallback;
}

// Timeline 3D (Lines Interconnect)
function initTimeline3D() {
    const container = document.getElementById('three-timeline') || document.querySelector('#profil #three-timeline');
    if (!container) return;
    const fallback = createFallback(container, 'Loading Timeline 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / 400, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(container.clientWidth, 400);
        container.appendChild(renderer.domElement);

        const points = [[-2,0,0], [0,0,0], [2,0,0]]; // Milestones 1983, 2017, 2025
        const geometry = new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p)));
        const material = new THREE.LineBasicMaterial({ color: 0x007bff });
        const line = new THREE.Line(geometry, material);
        scene.add(line);

        points.forEach(p => {
            const nodeGeo = new THREE.SphereGeometry(0.1);
            const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
            const node = new THREE.Mesh(nodeGeo, nodeMat);
            node.position.set(...p);
            scene.add(node);
        });

        function animate() {
            requestAnimationFrame(animate);
            line.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();
        fallback.style.display = 'none';
    } catch (e) {
        console.error('Timeline Error:', e);
        fallback.style.display = 'flex';
    }
}

// Infografis 3D (Morphing Shapes)
function initInfografis3D() {
    const container = document.getElementById('three-infografis') || document.querySelector('#kurikulum #three-infografis');
    if (!container) return;
    const fallback = createFallback(container, 'Loading Infografis 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / 400, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(container.clientWidth, 400);
        container.appendChild(renderer.domElement);

        const geometry = new THREE.SphereGeometry(1, 32, 32);
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
        const shape = new THREE.Mesh(geometry, material);
        scene.add(shape);

        gsap.to(shape.scale, { x: 1.5, y: 0.5, z: 1, duration: 2, yoyo: true, repeat: -1 });

        function animate() {
            requestAnimationFrame(animate);
            shape.rotation.x += 0.01;
            shape.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();
        fallback.style.display = 'none';
    } catch (e) {
        console.error('Infografis Error:', e);
        fallback.style.display = 'flex';
    }
}

// Tour 3D (Box Fasilitas)
function initTour3D() {
    const container = document.getElementById('three-tour') || document.querySelector('#fasilitas #three-tour');
    if (!container) return;
    const fallback = createFallback(container, 'Loading Tour 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / 400, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(container.clientWidth, 400);
        container.appendChild(renderer.domElement);

        const boxGeo = new THREE.BoxGeometry(1,1,1);
        const boxMat = new THREE.MeshBasicMaterial({ color: 0xffa500, wireframe: true });
        const box = new THREE.Mesh(boxGeo, boxMat);
        scene.add(box);

        function animate() {
            requestAnimationFrame(animate);
            box.rotation.x += 0.01;
            box.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();
        fallback.style.display = 'none';
    } catch (e) {
        console.error('Tour Error:', e);
        fallback.style.display = 'flex';
    }
}

// Grid 3D (Floating Cubes Galeri)
function initGrid3D() {
    const container = document.getElementById('three-grid') || document.querySelector('#galeri #three-grid');
    if (!container) return;
    const fallback = createFallback(container, 'Loading Grid 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / 400, 0.1, 1000);
        camera.position.z = 5;
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(container.clientWidth, 400);
        container.appendChild(renderer.domElement);

        for (let i = 0; i < 4; i++) {
            const cubeGeo = new THREE.BoxGeometry(0.5,0.5,0.5);
            const cubeMat = new THREE.MeshBasicMaterial({ color: 0xff0000 + i * 0x330000 });
            const cube = new THREE.Mesh(cubeGeo, cubeMat);
            cube.position.set((i-1.5)*1.5, 0, 0);
            scene.add(cube);
            gsap.to(cube.rotation, { y: Math.PI * 2, duration: 5, repeat: -1 });
        }

        function animate() {
            requestAnimationFrame(animate);
            renderer.render(scene, camera);
        }
        animate();
        fallback.style.display = 'none';
    } catch (e) {
        console.error('Grid Error:', e);
        fallback.style.display = 'flex';
    }
}

// Map 3D (Zoom ke Batang)
function initMap3D() {
    const container = document.getElementById('three-map') || document.querySelector('#kontak #three-map');
    if (!container) return;
    const fallback = createFallback(container, 'Loading Map 3D...');
    try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, container.clientWidth / 400, 0.1, 1000);
        camera.position.z = 3; // Zoom in
        const renderer = new THREE.WebGLRenderer({ alpha: true });
        renderer.setSize(container.clientWidth, 400);
        container.appendChild(renderer.domElement);

        const geo = new THREE.SphereGeometry(1.5, 32, 32);
        const mat = new THREE.MeshBasicMaterial({ color: 0x228b22, wireframe: true });
        const globe = new THREE.Mesh(geo, mat);
        scene.add(globe);

        const light = new THREE.AmbientLight(0xffffff);
        scene.add(light);

        function animate() {
            requestAnimationFrame(animate);
            globe.rotation.y += 0.005;
            renderer.render(scene, camera);
        }
        animate();
        fallback.style.display = 'none';
    } catch (e) {
        console.error('Map Error:', e);
        fallback.style.display = 'flex';
    }
}

// 3D Tilt & Hologram (Global)
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.3d-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            gsap.to(card, { rotationY: x * 20, rotationX: -y * 20, duration: 0.3 });
        });
        card.addEventListener('mouseleave', () => gsap.to(card, { rotationY: 0, rotationX: 0, duration: 0.3 }));

        // Sparks Petir Hover
        card.addEventListener('mouseenter', () => {
            for (let i = 0; i < 5; i++) {
                setTimeout(() => {
                    const spark = document.createElement('div');
                    spark.style.cssText = 'position: absolute; width: 4px; height: 4px; background: #ff0000; border-radius: 50%; pointer-events: none; z-index: 10; animation: spark-flash 0.5s ease-out forwards; left: ' + Math.random() * 100 + '%'; ' + 'top: ' + Math.random() * 100 + '%';';
                    card.appendChild(spark);
                    setTimeout(() => spark.remove(), 500);
                }, i * 100);
            }
        });
    });

    // Hologram Glow
    document.querySelectorAll('.guru-card').forEach(card => {
        card.addEventListener('mouseenter', () => gsap.to(card, { rotationY: 360, duration: 1, ease: "power2.inOut" }));
    });
});

// Form PPDB
document.getElementById('ppdb-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    alert(`Terima kasih, ${nama}! Pendaftaran PPDB dikirim. Hubungi sekolah untuk konfirmasi.`);
});

// Load 3D
window.addEventListener('load', initAll3D);
</script>
</body>
</html>