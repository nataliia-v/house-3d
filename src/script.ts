import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Timer } from 'three/addons/misc/Timer.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import GUI from 'lil-gui';

/**
 * Base
 */
// Debug
const gui = new GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

if (!canvas) {
    throw new Error('Canvas with class "webgl" was not found')
}

// Scene
const scene = new THREE.Scene();

/**
 * Textures
 */

// Floor
const textureLoader = new THREE.TextureLoader();

const floorTextures = textureLoader.load('./floor/alpha.jpg');
const floorColorTexture = textureLoader.load('./floor/coast_sand_rocks/coast_sand_rocks_02_diff_1k.jpg');
const floorARMTexture = textureLoader.load('./floor/coast_sand_rocks/coast_sand_rocks_02_arm_1k.jpg');
const floorNormalTexture = textureLoader.load('./floor/coast_sand_rocks/coast_sand_rocks_02_nor_gl_1k.jpg');
const floorDisplacementTexture = textureLoader.load('./floor/coast_sand_rocks/coast_sand_rocks_02_disp_1k.jpg');

floorColorTexture.colorSpace = THREE.SRGBColorSpace;

  floorColorTexture.repeat.set(4,4);
  floorNormalTexture.repeat.set(4,4);
  floorARMTexture.repeat.set(4,4);
  floorDisplacementTexture.repeat.set(4,4);
  
  floorColorTexture.wrapS = THREE.RepeatWrapping;
  floorNormalTexture.wrapS = THREE.RepeatWrapping;
  floorARMTexture.wrapS = THREE.RepeatWrapping;
  floorDisplacementTexture.wrapS = THREE.RepeatWrapping;
  
  floorColorTexture.wrapT = THREE.RepeatWrapping;
  floorNormalTexture.wrapT = THREE.RepeatWrapping;
  floorARMTexture.wrapT = THREE.RepeatWrapping;
  floorDisplacementTexture.wrapT = THREE.RepeatWrapping;

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20, 100, 100),
    new THREE.MeshStandardMaterial({
      alphaMap: floorTextures,
      transparent: true,
      map: floorColorTexture,
      aoMap: floorARMTexture,
      roughnessMap: floorARMTexture,
      metalnessMap: floorARMTexture,
      normalMap: floorNormalTexture,
      displacementMap: floorDisplacementTexture,
      displacementScale: 0.25,
      displacementBias: -0.1
    })
);

floor.rotation.x = - Math.PI * 0.5;

scene.add(floor);

gui.add(floor.material, 'displacementScale').min(0).max(1).step(0.001).name('Displacement Scale');
gui.add(floor.material, 'displacementBias').min(-1).max(1).step(0.001).name('Displacement Bias');

// Walls
const wallColorTexture = textureLoader.load('./wall/brick_wall_04_diff_1k.jpg');
const wallARMTexture = textureLoader.load('./wall/brick_wall_04_arm_1k.jpg');
const wallNormalTexture = textureLoader.load('./wall/brick_wall_04_nor_gl_1k.jpg');

wallColorTexture.colorSpace = THREE.SRGBColorSpace;

  wallColorTexture.repeat.set(3,3);
  wallNormalTexture.repeat.set(3,3);
  wallARMTexture.repeat.set(3,3);

  wallColorTexture.wrapS = THREE.RepeatWrapping;
  wallNormalTexture.wrapS = THREE.RepeatWrapping;
  wallARMTexture.wrapS = THREE.RepeatWrapping;
  
  wallColorTexture.wrapT = THREE.RepeatWrapping;
  wallNormalTexture.wrapT = THREE.RepeatWrapping;
  wallARMTexture.wrapT = THREE.RepeatWrapping;

  // Roof

const roofColorTexture = textureLoader.load('./roof/clay_roof_tiles_03_diff_1k.jpg');
const roofARMTexture = textureLoader.load('./roof/clay_roof_tiles_03_arm_1k.jpg');
const roofNormalTexture = textureLoader.load('./roof/clay_roof_tiles_03_nor_gl_1k.jpg');

roofColorTexture.colorSpace = THREE.SRGBColorSpace;

  roofColorTexture.repeat.set(3,3);
  roofNormalTexture.repeat.set(3,3);
  roofARMTexture.repeat.set(3,3);

  roofColorTexture.wrapS = THREE.RepeatWrapping;
  roofNormalTexture.wrapS = THREE.RepeatWrapping;
  roofARMTexture.wrapS = THREE.RepeatWrapping;
  
  roofColorTexture.wrapT = THREE.RepeatWrapping;
  roofNormalTexture.wrapT = THREE.RepeatWrapping;
  roofARMTexture.wrapT = THREE.RepeatWrapping;


// Door
const doorAlphaTextures = textureLoader.load('./door/alpha.jpg');
const doorColorTexture = textureLoader.load('./door/color.jpg');
const doorAAmbientOcclusionTexture = textureLoader.load('./door/ambientOcclusion.jpg');
const doorHeightTexture = textureLoader.load('./door/height.jpg');
const doorNormalTexture = textureLoader.load('./door/normal.jpg');
const doorMetalnessTexture = textureLoader.load('./door/metalness.jpg');
const doorRoughnessTexture = textureLoader.load('./door/roughness.jpg');

doorColorTexture.colorSpace = THREE.SRGBColorSpace;

/**
 * House
 */

const houseMeasurements = {
    width: 4,
    height: 2.5,
    depth: 4
}
// House container
const house = new THREE.Group();
scene.add(house);

// House walls
const walls = new THREE.Mesh(
    new THREE.BoxGeometry(houseMeasurements.width, houseMeasurements.height, houseMeasurements.depth),
    new THREE.MeshStandardMaterial({
        map: wallColorTexture,
        aoMap: wallARMTexture,
        roughnessMap: wallARMTexture,
        metalnessMap: wallARMTexture,
        normalMap: wallNormalTexture
    })
);

walls.position.y = houseMeasurements.height / 2; // Move the walls up so that the bottom is at y=0

house.add(walls);

// Roof
const roofMeasurements = {
  radius: 3.5,
  height: 1,
  radialSegments: 4
};

const roof = new THREE.Mesh (
    new THREE.ConeGeometry(roofMeasurements.radius, roofMeasurements.height, roofMeasurements.radialSegments),
    new THREE.MeshStandardMaterial({
        map: roofColorTexture,
        aoMap: roofARMTexture,
        roughnessMap: roofARMTexture,
        metalnessMap: roofARMTexture,
        normalMap: roofNormalTexture
    })
);

roof.position.y = houseMeasurements.height + (roofMeasurements.height / 2); // Position the roof on top of the walls
roof.rotation.y = Math.PI / 4; // Rotate the roof to align with the walls

house.add(roof);

// Door
const doorMeasurements = {
    width: 2.2,
    height: 2.2,
};

const door = new THREE.Mesh(
    new THREE.PlaneGeometry(doorMeasurements.width, doorMeasurements.height, 100, 100),
    new THREE.MeshStandardMaterial({
      map: doorColorTexture,
      alphaMap: doorAlphaTextures,
      transparent: true,
      aoMap: doorAAmbientOcclusionTexture,
      displacementMap: doorHeightTexture,
      normalMap: doorNormalTexture,
      metalnessMap: doorMetalnessTexture,
      roughnessMap: doorRoughnessTexture,
      displacementScale: 0.15,
      displacementBias: -0.04
    })
);

door.position.y = 1;
door.position.z = 2 + 0.001; // added 0.001 to prevent z-fighting with the walls
house.add(door);

/**
 * Bush model
 */
const gltfLoader = new GLTFLoader();

gltfLoader.load(
    `${import.meta.env.BASE_URL}models/low_poly_bush_forsythia.glb`,
    (gltf) =>
    {
        const bush = gltf.scene

        bush.scale.set(10, 10, 10)
        bush.position.set(2.5, 0, 2.5)

        scene.add(bush)

        console.log('bush loaded', bush)
    },
    undefined,
    (error) =>
    {
        console.error('glb loading error', error)
    }
)
  
/**
 * Dark Rose
 */

gltfLoader.load(
    `${import.meta.env.BASE_URL}models/rose_bush.glb`,
    (gltf) =>
    {
        const bush = gltf.scene

        bush.scale.set(0.5,0.5, 0.5)
        bush.position.set(-1.5, 0, 3.5)

        scene.add(bush)

        console.log('bush loaded', bush)
    },
    undefined,
    (error) =>
    {
        console.error('glb loading error', error)
    }
)

/**
 * Realistic Bush`
 */

const gltfRealisticBushLoader = new GLTFLoader();

gltfRealisticBushLoader.load(
    `${import.meta.env.BASE_URL}models/photorealistic_bush.glb`,
    (gltf) =>
    {
        const bush = gltf.scene

        bush.scale.set(0.5,0.5, 0.5)
        bush.position.set(1.5, 6.7, 2.5)

        scene.add(bush)

        console.log('bush loaded', bush)
    },
    undefined,
    (error) =>
    {
        console.error('glb loading error', error)
    }
)



/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#86cdff', 0.275)
scene.add(ambientLight)

// Directional light
const directionalLight = new THREE.DirectionalLight('#86cdff', 1)
directionalLight.position.set(3, 2, -8);
scene.add(directionalLight)

gui.add(directionalLight, 'intensity').min(0).max(10).step(0.001).name('Directional Light Intensity');

// Door light
const doorLight = new THREE.PointLight('#ff7d46', 5)
doorLight.position.set(0, 2.2, 2.5)
house.add(doorLight)

// Ghost lights
const ghost1 = new THREE.PointLight('#8800ff', 6)
const ghost2 = new THREE.PointLight('#ff0088', 6)
const ghost3 = new THREE.PointLight('#ff0000', 6)
scene.add(ghost1, ghost2, ghost3)


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true;
controls.target.set(0, 1.5, 0)


/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const timer = new Timer()

const tick = () =>
{
    // Timer
    timer.update()
    const elapsedTime = timer.getElapsed()

    // Ghost lights animation
    const ghost1Angle = elapsedTime * 0.5
    ghost1.position.x = Math.cos(ghost1Angle) * 4
    ghost1.position.z = Math.sin(ghost1Angle) * 4
    ghost1.position.y = Math.sin(ghost1Angle) * Math.sin(ghost1Angle * 2.34) * Math.sin(ghost1Angle * 3.45)

    const ghost2Angle = - elapsedTime * 0.38
    ghost2.position.x = Math.cos(ghost2Angle) * 5
    ghost2.position.z = Math.sin(ghost2Angle) * 5
    ghost2.position.y = Math.sin(ghost2Angle) * Math.sin(ghost2Angle * 2.34) * Math.sin(ghost2Angle * 3.45)

    const ghost3Angle = elapsedTime * 0.23
    ghost3.position.x = Math.cos(ghost3Angle) * 6
    ghost3.position.z = Math.sin(ghost3Angle) * 6
    ghost3.position.y = Math.sin(ghost3Angle) * Math.sin(ghost3Angle * 2.34) * Math.sin(ghost3Angle * 3.45)

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
