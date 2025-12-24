import React, { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMousePosition } from "../hooks/useMousePosition";

export function SpaceShip(props) {
  const { nodes, materials } = useGLTF("/models/spaceship.glb");
  const starShip = useRef();

  const targetPosition = useRef({ x: 0, y: 0 });
  const mousePosition = useMousePosition();

  useGSAP(
    () => {
      const tl = gsap.timeline();
      tl.from(
        starShip.current.position,
        {
          y: 5,
          duration: 3,
          ease: "circ.out",
        },
        "-=25%"
      );
      gsap.ticker.add(() => {
        // Lerp suave para posição do mouse (0.05 = velocidade lenta)
        targetPosition.current.x +=
          (mousePosition.x * 0.3 - targetPosition.current.x) * 0.05;
        targetPosition.current.y +=
          (mousePosition.y * 0.3 - targetPosition.current.y) * 0.05;

        // Aplica a posição suavizada
        if (starShip.current) {
          starShip.current.position.x = targetPosition.current.x;
          starShip.current.position.y = targetPosition.current.y;
        }
      });
    },
    { scope: starShip }
  );

  return (
    <group {...props} dispose={null}>
      <mesh
        ref={starShip}
        castShadow
        receiveShadow
        geometry={nodes.Starship_Material003_0.geometry}
        material={materials["Material.003"]}
        rotation={[-0.124, 3, -0.778]}
        scale={0.002}
      />
    </group>
  );
}

useGLTF.preload("/models/spaceship.glb");
