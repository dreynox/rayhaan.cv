import * as THREE from "three";
import { DRACOLoader, GLTF, GLTFLoader } from "three-stdlib";
import { setCharTimeline, setAllTimeline } from "../../utils/GsapScroll";

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("/draco/");
  loader.setDRACOLoader(dracoLoader);

  const loadCharacter = () => {
    return new Promise<GLTF | null>((resolve, reject) => {
      try {
        loader.load(
          "/models/rayhaan.glb",
          async (gltf) => {
            const character = gltf.scene;

            // Scale and align Avaturn character so head aligns with camera frame (Y ≈ 13.1)
            character.scale.set(7.8, 7.8, 7.8);
            character.position.set(0, 0.2, 0);

            // Natural arm resting pose (brings arms down from T-pose to relaxed sides)
            const leftArm = character.getObjectByName("LeftArm");
            const rightArm = character.getObjectByName("RightArm");
            if (leftArm) {
              leftArm.rotation.z = -1.25;
              leftArm.rotation.x = 0.15;
            }
            if (rightArm) {
              rightArm.rotation.z = 1.25;
              rightArm.rotation.x = 0.15;
            }
            const leftForeArm = character.getObjectByName("LeftForeArm");
            const rightForeArm = character.getObjectByName("RightForeArm");
            if (leftForeArm) {
              leftForeArm.rotation.y = -0.25;
            }
            if (rightForeArm) {
              rightForeArm.rotation.y = 0.25;
            }

            await renderer.compileAsync(character, camera, scene);
            character.traverse((child: any) => {
              if (child.isMesh) {
                const mesh = child as THREE.Mesh;
                child.castShadow = true;
                child.receiveShadow = true;
                mesh.frustumCulled = true;
              }
            });

            resolve(gltf);
            setCharTimeline(character, camera);
            setAllTimeline();

            const footR = character.getObjectByName("footR");
            if (footR) footR.position.y = 3.36;
            const footL = character.getObjectByName("footL");
            if (footL) footL.position.y = 3.36;

            dracoLoader.dispose();
          },
          undefined,
          (error) => {
            console.error("Error loading GLTF model:", error);
            reject(error);
          }
        );
      } catch (err) {
        reject(err);
        console.error(err);
      }
    });
  };

  return { loadCharacter };
};

export default setCharacter;
