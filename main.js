import * as THREE from "three";
import WebGL from "three/addons/capabilities/WebGL.js";

const canvas = document.querySelector("#canvas")
const renderer = new THREE.WebGLRenderer({canvas});
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const loader = new THREE.TextureLoader();

camera.position.z = 5;
scene.background = new THREE.Color(0x111111)

function loadColorTexture(path) {
    const texture = loader.load(path);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({map: loadColorTexture("assets/cat2.png")});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

function resizeRendererToDisplaySize() {
    const canvas = renderer.domElement;
    const pixelRatio = window.devicePixelRatio;

    const width  = Math.floor(canvas.clientWidth  * pixelRatio);
    const height = Math.floor(canvas.clientHeight * pixelRatio);

    const needResize = canvas.width !== width || canvas.height !== height;
    if (needResize) {
        renderer.setSize(width, height, false);
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
    }
}

function animate(time) {
    cube.rotation.x = time / 2000;
    cube.rotation.y = time / 1000;
    
    resizeRendererToDisplaySize()
    
    renderer.render(scene, camera);
}

if (WebGL.isWebGL2Available()) {
    renderer.setAnimationLoop(animate);
} else {
    const warning = WebGL.getWebGL2ErrorMessage();
    document.getElementById('container').appendChild(warning);
}