"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type RepairScene3DProps = {
  activeStage: number;
};

const COLORS = {
  concrete: 0x8d8982,
  plaster: 0xe8e0d5,
  oak: 0xa77749,
  oakDark: 0x5a4030,
  graphite: 0x28272a,
  bronze: 0xc99452,
  ceramic: 0xf1eee8,
  textile: 0x6f665e,
  glass: 0x9db2b7,
  green: 0x6d795f,
};

function material(
  color: number,
  options: Partial<THREE.MeshStandardMaterialParameters> = {},
) {
  const result = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.74,
    metalness: 0.02,
    transparent: true,
    ...options,
  });
  result.userData.baseOpacity = options.opacity ?? 1;
  return result;
}

function box(
  parent: THREE.Group,
  size: [number, number, number],
  position: [number, number, number],
  meshMaterial: THREE.Material,
  rotation: [number, number, number] = [0, 0, 0],
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), meshMaterial);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinder(
  parent: THREE.Group,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  position: [number, number, number],
  meshMaterial: THREE.Material,
  rotation: [number, number, number] = [0, 0, 0],
) {
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 20),
    meshMaterial,
  );
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function setOpacity(group: THREE.Group, opacity: number) {
  group.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    materials.forEach((entry) => {
      const baseOpacity = Number(entry.userData.baseOpacity ?? 1);
      entry.transparent = true;
      entry.opacity = opacity * baseOpacity;
      entry.depthWrite = entry.opacity > 0.65;
    });
  });
}

function buildApartment() {
  const root = new THREE.Group();
  root.rotation.y = -0.08;

  const groups = Array.from({ length: 9 }, () => new THREE.Group());
  groups.forEach((group, index) => {
    group.userData.stage = index;
    group.userData.opacity = index === 0 ? 1 : 0;
    root.add(group);
  });

  const raw = material(COLORS.concrete, { roughness: 0.94 });
  const darkEdge = material(0x4f4b46, { roughness: 0.9 });
  const warmWhite = material(COLORS.plaster);
  const oak = material(COLORS.oak);
  const oakDark = material(COLORS.oakDark);
  const graphite = material(COLORS.graphite, { roughness: 0.46 });
  const bronze = material(COLORS.bronze, {
    metalness: 0.46,
    roughness: 0.36,
  });
  const ceramic = material(COLORS.ceramic, { roughness: 0.34 });
  const textile = material(COLORS.textile, { roughness: 0.96 });
  const glass = material(COLORS.glass, {
    opacity: 0.25,
    roughness: 0.16,
    depthWrite: false,
  });

  // 01 — recognisable white-box shell and room geometry.
  box(groups[0], [8.2, 0.18, 6.2], [0, 0, 0], raw);
  box(groups[0], [8.2, 2.8, 0.14], [0, 1.38, -3.03], raw);
  box(groups[0], [0.14, 2.8, 6.2], [-4.03, 1.38, 0], raw);
  box(groups[0], [0.12, 2.25, 2.35], [1.3, 1.12, -1.85], raw);
  box(groups[0], [2.45, 0.5, 0.12], [2.48, 0.25, -0.72], raw);
  box(groups[0], [1.62, 0.08, 0.08], [2.7, 1.68, -2.94], darkEdge);
  box(groups[0], [0.08, 1.18, 0.08], [1.93, 1.68, -2.94], darkEdge);
  box(groups[0], [0.08, 1.18, 0.08], [3.47, 1.68, -2.94], darkEdge);

  const grid = new THREE.GridHelper(8.2, 16, 0x6a655e, 0x6a655e);
  grid.position.y = 0.105;
  grid.scale.z = 0.75;
  const gridMaterials = Array.isArray(grid.material)
    ? grid.material
    : [grid.material];
  gridMaterials.forEach((entry) => {
    entry.transparent = true;
    entry.opacity = 0.36;
  });
  groups[0].add(grid);

  // 02 — floor finish, laid in readable planks.
  for (let row = 0; row < 10; row += 1) {
    box(
      groups[1],
      [8.04, 0.055, 0.54],
      [0, 0.13, -2.7 + row * 0.6],
      material(row % 2 ? 0x9b6d45 : 0xab7b4e, { roughness: 0.82 }),
    );
  }

  // 03 — wall finish; thin layers preserve the cutaway.
  box(groups[2], [8.08, 2.67, 0.055], [0, 1.4, -2.94], warmWhite);
  box(groups[2], [0.055, 2.67, 6.05], [-3.94, 1.4, 0], warmWhite);
  box(groups[2], [0.055, 2.14, 2.27], [1.23, 1.14, -1.84], warmWhite);
  box(groups[2], [2.32, 0.46, 0.055], [2.44, 0.28, -0.78], warmWhite);

  // 04 — doors, shown with frames and open leaves.
  const addDoor = (
    position: [number, number, number],
    rotation: [number, number, number],
  ) => {
    const door = new THREE.Group();
    door.position.set(...position);
    door.rotation.set(...rotation);
    box(door, [0.1, 2.05, 0.12], [-0.48, 1.03, 0], oakDark);
    box(door, [0.1, 2.05, 0.12], [0.48, 1.03, 0], oakDark);
    box(door, [1.06, 0.1, 0.12], [0, 2.02, 0], oakDark);
    const leaf = box(
      door,
      [0.9, 1.9, 0.07],
      [0.43, 1.01, 0.28],
      oak,
      [0, -0.58, 0],
    );
    leaf.geometry.translate(-0.45, 0, 0);
    cylinder(door, 0.035, 0.035, 0.12, [0.68, 1.03, 0.16], bronze, [
      Math.PI / 2,
      0,
      0,
    ]);
    groups[3].add(door);
  };
  addDoor([1.28, 0.12, -1.55], [0, Math.PI / 2, 0]);
  addDoor([-1.75, 0.12, -2.94], [0, 0, 0]);

  // 05 — unmistakable bathroom fixtures.
  const bathroom = groups[4];
  box(bathroom, [0.58, 0.62, 0.44], [2.0, 0.43, -2.46], ceramic);
  cylinder(bathroom, 0.34, 0.3, 0.2, [2.0, 0.56, -2.06], ceramic);
  const seat = new THREE.Mesh(
    new THREE.TorusGeometry(0.27, 0.055, 8, 24),
    ceramic,
  );
  seat.rotation.x = Math.PI / 2;
  seat.position.set(2, 0.68, -2.04);
  bathroom.add(seat);
  box(bathroom, [0.88, 0.18, 0.5], [3.12, 0.84, -2.55], ceramic);
  box(bathroom, [0.48, 0.72, 0.38], [3.12, 0.42, -2.55], warmWhite);
  cylinder(bathroom, 0.035, 0.035, 0.46, [3.12, 1.12, -2.61], bronze);
  cylinder(bathroom, 0.035, 0.035, 0.34, [3.28, 1.32, -2.61], bronze, [
    0,
    0,
    Math.PI / 2,
  ]);
  box(bathroom, [1.08, 0.08, 1.05], [2.78, 0.2, -1.25], ceramic);
  box(bathroom, [0.045, 1.8, 1.05], [3.3, 1.05, -1.25], glass);
  box(bathroom, [1.08, 1.8, 0.045], [2.78, 1.05, -0.74], glass);

  // 06 — complete kitchen run with cabinets, worktop and sink.
  const kitchen = groups[5];
  for (let index = 0; index < 4; index += 1) {
    box(
      kitchen,
      [0.72, 0.82, 0.58],
      [-2.98 + index * 0.74, 0.55, -2.6],
      index === 2 ? graphite : oakDark,
    );
    box(
      kitchen,
      [0.72, 0.58, 0.36],
      [-2.98 + index * 0.74, 2.02, -2.79],
      index === 1 ? graphite : oak,
    );
  }
  box(kitchen, [3.05, 0.12, 0.72], [-1.86, 1.0, -2.53], warmWhite);
  box(kitchen, [0.62, 0.055, 0.38], [-1.5, 1.08, -2.49], graphite);
  cylinder(kitchen, 0.028, 0.028, 0.4, [-1.5, 1.3, -2.68], bronze);

  // 07 — wardrobe, sofa, table and dining chairs.
  const furniture = groups[6];
  for (let index = 0; index < 3; index += 1) {
    box(
      furniture,
      [0.68, 2.15, 0.55],
      [-3.56, 1.22, 1.48 + index * 0.72],
      index === 1 ? oak : oakDark,
    );
  }
  box(furniture, [2.45, 0.34, 0.92], [-0.5, 0.48, 1.62], textile);
  box(furniture, [2.45, 0.86, 0.25], [-0.5, 0.85, 2.02], textile);
  box(furniture, [0.3, 0.58, 0.92], [-1.7, 0.54, 1.62], textile);
  box(furniture, [0.3, 0.58, 0.92], [0.7, 0.54, 1.62], textile);
  box(furniture, [1.45, 0.12, 0.78], [2.3, 0.7, 1.7], oak);
  for (const x of [1.72, 2.88]) {
    for (const z of [1.43, 1.97]) {
      cylinder(furniture, 0.035, 0.035, 0.62, [x, 0.36, z], oakDark);
    }
  }

  // 08 — separately visible appliances.
  const appliances = groups[7];
  box(appliances, [0.78, 2.0, 0.66], [0.35, 1.18, -2.56], graphite);
  box(appliances, [0.6, 0.7, 0.04], [-2.24, 0.58, -2.29], graphite);
  box(appliances, [0.68, 0.74, 0.62], [1.64, 0.58, -2.18], warmWhite);
  const washerDoor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 0.035, 24),
    glass,
  );
  washerDoor.rotation.x = Math.PI / 2;
  washerDoor.position.set(1.64, 0.61, -1.85);
  appliances.add(washerDoor);
  box(appliances, [0.5, 0.035, 0.38], [-2.85, 1.08, -2.46], graphite);

  // 09 — warm, finished details that signal readiness for life.
  const ready = groups[8];
  box(ready, [2.7, 0.035, 1.48], [-0.5, 0.18, 1.63], material(0x9a7e64));
  cylinder(ready, 0.24, 0.19, 0.44, [2.98, 0.39, 0.88], material(0x726257));
  cylinder(ready, 0.035, 0.045, 0.9, [2.98, 1.03, 0.88], material(COLORS.green));
  for (let index = 0; index < 4; index += 1) {
    const leaf = box(
      ready,
      [0.08, 0.45, 0.2],
      [2.98 + (index % 2 ? 0.14 : -0.14), 1.45, 0.88],
      material(COLORS.green),
      [0, index * 0.7, index % 2 ? 0.45 : -0.45],
    );
    leaf.castShadow = false;
  }
  cylinder(ready, 0.14, 0.2, 0.16, [2.25, 2.62, 1.68], bronze);

  groups.forEach((group, index) => setOpacity(group, index === 0 ? 1 : 0));
  return { root, groups };
}

export function RepairScene3D({ activeStage }: RepairScene3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeStageRef = useRef(activeStage);
  const wakeRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeStageRef.current = activeStage;
    wakeRenderRef.current?.();
  }, [activeStage]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      mount.classList.add("is-fallback");
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 60);
    camera.position.set(9.4, 8.2, 10.7);
    camera.lookAt(0, 0.55, 0);

    scene.add(new THREE.HemisphereLight(0xf4e8d8, 0x19171b, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffe0af, 3.3);
    keyLight.position.set(4, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 28;
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x9a7f65, 1.25);
    fillLight.position.set(-6, 4, 2);
    scene.add(fillLight);

    const { root, groups } = buildApartment();
    root.position.set(0.15, -0.35, 0);
    scene.add(root);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const compact = window.matchMedia("(max-width: 767px)").matches;
    const pointer = new THREE.Vector2();
    const pointerTarget = new THREE.Vector2();
    let running = false;
    let animationFrame = 0;

    const renderFrame = () => {
      let unsettled = false;
      groups.forEach((group, index) => {
        const target = index <= activeStageRef.current ? 1 : 0;
        const current = Number(group.userData.opacity ?? 0);
        const next = reducedMotion
          ? target
          : THREE.MathUtils.lerp(current, target, 0.105);
        group.userData.opacity = Math.abs(next - target) < 0.008 ? target : next;
        const value = Number(group.userData.opacity);
        group.visible = value > 0.008;
        group.scale.setScalar(0.965 + value * 0.035);
        setOpacity(group, value);
        if (Math.abs(value - target) >= 0.008) unsettled = true;
      });

      if (!compact && !reducedMotion) {
        pointer.lerp(pointerTarget, 0.075);
        root.rotation.y = -0.08 + pointer.x * 0.09;
        root.rotation.x = pointer.y * 0.045;
        if (pointer.distanceTo(pointerTarget) > 0.003) unsettled = true;
      }

      renderer.render(scene, camera);
      mount.dataset.drawCalls = String(renderer.info.render.calls);
      mount.dataset.triangles = String(renderer.info.render.triangles);
      if (unsettled) {
        animationFrame = requestAnimationFrame(renderFrame);
      } else {
        running = false;
      }
    };

    const wakeRender = () => {
      if (running) return;
      running = true;
      animationFrame = requestAnimationFrame(renderFrame);
    };
    wakeRenderRef.current = wakeRender;
    const syncStageFromDom = () => {
      activeStageRef.current = Number(mount.dataset.activeStage ?? 0);
      wakeRender();
    };
    const stageObserver = new MutationObserver(syncStageFromDom);
    stageObserver.observe(mount, {
      attributes: true,
      attributeFilter: ["data-active-stage"],
    });

    const resize = () => {
      const width = Math.max(1, mount.clientWidth);
      const height = Math.max(1, mount.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1.2 : 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = compact ? 45 : width < 900 ? 34 : 30;
      camera.updateProjectionMatrix();
      wakeRender();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (compact || reducedMotion) return;
      const bounds = mount.getBoundingClientRect();
      pointerTarget.set(
        ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
        ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
      );
      wakeRender();
    };
    const onPointerLeave = () => {
      pointerTarget.set(0, 0);
      wakeRender();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    mount.addEventListener("pointermove", onPointerMove, { passive: true });
    mount.addEventListener("pointerleave", onPointerLeave);
    syncStageFromDom();
    resize();
    wakeRender();

    return () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      stageObserver.disconnect();
      mount.removeEventListener("pointermove", onPointerMove);
      mount.removeEventListener("pointerleave", onPointerLeave);
      wakeRenderRef.current = null;
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        materials.forEach((entry) => entry.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      className="repair-scene-canvas"
      data-active-stage={activeStage}
      ref={mountRef}
      role="img"
      aria-label="Трёхмерная схема квартиры, которая последовательно проходит девять этапов ремонта"
    >
      <div className="repair-scene-canvas__fallback" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
