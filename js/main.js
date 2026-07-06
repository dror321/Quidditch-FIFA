import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth,window.innerHeight);

document.body.appendChild(renderer.domElement);

// אור
const light = new THREE.DirectionalLight(0xffffff,3);
light.position.set(10,20,10);
scene.add(light);

// רצפה
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(500,500),
    new THREE.MeshStandardMaterial({
        color:0x2ecc71
    })
);

ground.rotation.x = -Math.PI/2;
scene.add(ground);

// קבוצה שמייצגת את השחקן
const player = new THREE.Group();

// גוף
const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.4, 1.2, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);

// מטאטא
const broom = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05,0.05,2),
    new THREE.MeshStandardMaterial({ color: 0x5c4033 })
);

broom.rotation.z = Math.PI / 2;
broom.position.set(0, -0.3, 0);

player.add(body);
player.add(broom);

player.position.set(0,3,0);

scene.add(player);

camera.position.set(0,6,10);
camera.lookAt(player.position);

const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

function animate() {

    requestAnimationFrame(animate);

    const speed = 0.1;

    if(keys["w"]) player.position.z -= speed;
    if(keys["s"]) player.position.z += speed;
    if(keys["a"]) player.position.x -= speed;
    if(keys["d"]) player.position.x += speed;
    if(keys[" "]) player.position.y += speed;
    if(keys["shift"]) player.position.y -= speed;

    camera.position.lerp(
        new THREE.Vector3(
            player.position.x,
            player.position.y + 4,
            player.position.z + 8
        ),
        0.08
    );

    camera.lookAt(player.position);

    renderer.render(scene, camera);
}

animate();

window.addEventListener("resize",()=>{

camera.aspect=window.innerWidth/window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth,window.innerHeight);

});