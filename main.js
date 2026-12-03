import './style.css'

import * as THREE from 'three';

import { EffectComposer } 
  from 'three/addons/postprocessing/EffectComposer.js';

import { RenderPass } 
  from 'three/addons/postprocessing/RenderPass.js';

import { UnrealBloomPass } 
  from 'three/addons/postprocessing/UnrealBloomPass.js';

// Create the scene

const scene = new THREE.Scene();

// Create the camera

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// Create the renderer

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector('#bg'),

});

renderer.setPixelRatio( window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// set up the post-processing composer and passes

const composer = new EffectComposer(renderer);

composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.3, // glow strength - how intense the glow is
  0.5, // glow radius - how broadly the glow spreads and softens
  0.75 // brightness threshold - determines how bright something must be before it starts glowing
);

composer.addPass(bloomPass);



camera.position.setZ(50);

//create shape

const geometry = new THREE.TorusGeometry(10, 3, 16, 100);

const material = new THREE.MeshStandardMaterial({
  color: 0xFF6347,      // base surface color
  emissive: 0xFFFFFF,   // remember normal material requires light... emissive gives the material its own glowing color, as if it's producing light.
  emissiveIntensity: 1.835, // how intense the emission is
});

const torus = new THREE.Mesh(geometry, material);

scene.add(torus);

const pointLight = new THREE.PointLight(0xffffff);
pointLight.position.set(5, 5, 5);

const ambientLight = new THREE.AmbientLight(0xffffff);
ambientLight.position.set(5, 5, 5);

scene.add(pointLight, ambientLight);

function animate() {
  requestAnimationFrame( animate );

  torus.rotation.x += 0.01;
  torus.rotation.y += 0.005;
  torus.rotation.z += 0.01;


  composer.render();
}

animate();

window.addEventListener('resze', () => {
  camera.aspect - window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
})