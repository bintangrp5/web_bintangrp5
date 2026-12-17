import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { portfolioData } from '../data/portfolioData';
import cardFrontImg from '../assets/lanyard-front.jpg';
import cardBackImg from '../assets/lanyard-back.jpg';

/**
 * @param {any} path
 * @param {number} x
 * @param {number} y
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
function createRoundedRectPath(path, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  path.moveTo(x + r, y);
  path.lineTo(x + width - r, y);
  path.quadraticCurveTo(x + width, y, x + width, y + r);
  path.lineTo(x + width, y + height - r);
  path.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  path.lineTo(x + r, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
}

/**
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  createRoundedRectPath(shape, -width / 2, -height / 2, width, height, radius);
  return shape;
}

/**
 * @param {number} x
 * @param {number} y
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
function createHolePath(x, y, width, height, radius) {
  const path = new THREE.Path();
  const r = Math.min(radius, width / 2, height / 2);
  // Clockwise path for Three.js shape holes
  path.moveTo(x + r, y);
  path.quadraticCurveTo(x, y, x, y + r);
  path.lineTo(x, y + height - r);
  path.quadraticCurveTo(x, y + height, x + r, y + height);
  path.lineTo(x + width - r, y + height);
  path.quadraticCurveTo(x + width, y + height, x + width, y + height - r);
  path.lineTo(x + width, y + r);
  path.quadraticCurveTo(x + width, y, x + width - r, y);
  path.lineTo(x + r, y);
  return path;
}

/**
 * @param {number} width
 * @param {number} height
 * @param {number} radius
 */
function createNormalizedRoundedCardGeo(width, height, radius) {
  const shape = createRoundedRectShape(width, height, radius);
  const geo = new THREE.ShapeGeometry(shape, 16);
  const posAttr = geo.attributes.position;
  const uvAttr = geo.attributes.uv;

  for (let i = 0; i < posAttr.count; i += 1) {
    const u = (posAttr.getX(i) + width / 2) / width;
    const v = (posAttr.getY(i) + height / 2) / height;
    uvAttr.setXY(i, u, v);
  }
  uvAttr.needsUpdate = true;
  return geo;
}

function createStrapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallbackTex = new THREE.CanvasTexture(canvas);
    fallbackTex.colorSpace = THREE.SRGBColorSpace;
    return fallbackTex;
  }

  // Deep matte dark lanyard fabric
  ctx.fillStyle = '#0c1326';
  ctx.fillRect(0, 0, 256, 1024);

  // Subtle woven fabric texture
  ctx.fillStyle = 'rgba(44, 103, 237, 0.14)';
  for (let y = 0; y < 1024; y += 16) {
    ctx.fillRect(0, y, 256, 4);
  }

  // Border trim
  ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
  ctx.fillRect(8, 0, 6, 1024);
  ctx.fillRect(242, 0, 6, 1024);

  // Vertical brand text along the strap
  ctx.save();
  ctx.translate(128, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '800 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = `${portfolioData.brand.fullName}   •   ${portfolioData.brand.terminalName}   •   `;
  ctx.fillText(label, 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2.2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * @param {any} curve
 * @param {number} segments
 * @param {number} halfWidth
 * @param {number} twistEndAngle
 */
function createFlatRibbonGeometry(curve, segments, halfWidth, twistEndAngle) {
  const positions = [];
  const uvs = [];
  const indices = [];

  const points = curve.getPoints(segments);
  const clampedTwist = 2 * Math.asin(THREE.MathUtils.clamp(Math.sin(twistEndAngle * 0.5), -1, 1));

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const p = points[i];

    const u = THREE.MathUtils.smoothstep(t, 0.18, 0.96);
    const twist = clampedTwist * u;
    const nx = Math.cos(twist) * halfWidth;
    const nz = Math.sin(twist) * halfWidth;

    positions.push(p.x - nx, p.y, p.z - nz);
    positions.push(p.x + nx, p.y, p.z + nz);

    uvs.push(0, t);
    uvs.push(1, t);

    if (i < segments) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function Lanyard3D() {
  /** @type {any} */
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || 680,
    });

    /**
     * @param {number} w
     * @param {number} h
     */
    const getCameraZ = (w, h) => {
      const aspect = w / Math.max(h, 1);
      if (w < 420 || aspect < 0.72) return 13.8;
      if (w < 768) return 15.2;
      if (aspect < 1.15) return 10.6;
      return 9.4;
    };

    const outerWApprox = 2.29;
    const outerHApprox = 3.36;

    /**
     * Aligns the 3D lanyard directly to the rendered `.hero-lanyard-spacer` column
     * so desktop, split-screen, and mobile-desktop viewports never overlap hero text.
     * @param {number} w
     * @param {any} cam
     */
    const getRestLayout = (w, cam) => {
      const vFovRad = THREE.MathUtils.degToRad(cam.fov);
      const visH = 2 * Math.tan(vFovRad / 2) * cam.position.z;
      const visW = visH * cam.aspect;

      const spacer = container.parentElement?.querySelector('.hero-lanyard-spacer');
      if (spacer) {
        const cRect = container.getBoundingClientRect();
        const sRect = spacer.getBoundingClientRect();
        if (sRect.width > 20 && cRect.width > 0) {
          const centerPx = sRect.left + sRect.width / 2 - cRect.left;
          const ndcX = (centerPx / cRect.width) * 2 - 1;
          const worldX = ndcX * (visW / 2);
          const spacerWorldW = (sRect.width / cRect.width) * visW;
          const fitW = (spacerWorldW * 0.74) / outerWApprox;
          const fitH = (visH * 0.64) / outerHApprox;
          const scale = THREE.MathUtils.clamp(Math.min(1, fitW, fitH), 0.56, 1);
          return { x: worldX, y: -0.22, scale };
        }
      }

      if (window.innerWidth < 768) {
        return { x: 0, y: -0.35, scale: 1 };
      }
      const containerFrac = Math.min(1, 1240 / Math.max(w, 1));
      return {
        x: visW * containerFrac * 0.25,
        y: -0.25,
        scale: 1,
      };
    };

    let { w: width, h: height } = getSize();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, getCameraZ(width, height));

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.35);
    keyLight.position.set(4, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 4.2, 22);
    rimLight.position.set(-2.5, 1.5, 5);
    scene.add(rimLight);

    const blueGlow = new THREE.PointLight(0x2c67ed, 3.2, 20);
    blueGlow.position.set(5, -2, 4);
    scene.add(blueGlow);

    // Card + Plastic ID Holder + Clasp Assembly Group
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const frontTex = loader.load(cardFrontImg);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = maxAniso;

    const backTex = loader.load(cardBackImg);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.anisotropy = maxAniso;

    const strapTex = createStrapTexture();

    // Inner printed card dimensions matching exact 723x1024 artwork ratio
    const innerW = 2.12;
    const innerH = innerW * (1024 / 723);
    const sideMargin = 0.085;
    const bottomMargin = 0.085;
    const topMargin = 0.27;

    const outerW = innerW + sideMargin * 2;
    const outerH = innerH + topMargin + bottomMargin;
    const innerOffsetY = (bottomMargin - topMargin) / 2;

    // 1. Outer molded dark-plastic ID card holder frame with top lanyard punch slot
    const holderShape = createRoundedRectShape(outerW, outerH, 0.14);
    const windowCutoutW = innerW - 0.012;
    const windowCutoutH = innerH - 0.012;
    holderShape.holes.push(
      createHolePath(
        -windowCutoutW / 2,
        innerOffsetY - windowCutoutH / 2,
        windowCutoutW,
        windowCutoutH,
        0.055
      )
    );
    const slotW = 0.44;
    const slotH = 0.082;
    const slotY = outerH / 2 - topMargin * 0.5 - slotH / 2;
    holderShape.holes.push(createHolePath(-slotW / 2, slotY, slotW, slotH, slotH / 2));

    const holderDepth = 0.058;
    const holderGeo = new THREE.ExtrudeGeometry(holderShape, {
      depth: holderDepth,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 16,
    });
    holderGeo.translate(0, 0, -holderDepth / 2);

    const holderMat = new THREE.MeshPhysicalMaterial({
      color: 0x101622,
      roughness: 0.24,
      metalness: 0.12,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
      reflectivity: 0.9,
    });
    const holderMesh = new THREE.Mesh(holderGeo, holderMat);
    cardGroup.add(holderMesh);

    // Subtle frosted plastic rim outline so the rounded outer edge reads clearly against dark space
    const rimPoints = holderShape.getPoints(48);
    const rimLineGeo = new THREE.BufferGeometry().setFromPoints(
      rimPoints.map((/** @type {any} */ pt) => new THREE.Vector3(pt.x, pt.y, 0))
    );
    const rimLineMat = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.28,
    });
    const frontRimLine = new THREE.LineLoop(rimLineGeo, rimLineMat);
    frontRimLine.position.z = holderDepth / 2 + 0.012;
    cardGroup.add(frontRimLine);

    const backRimLine = new THREE.LineLoop(rimLineGeo, rimLineMat);
    backRimLine.position.z = -holderDepth / 2 - 0.012;
    cardGroup.add(backRimLine);

    // 2. Inner backing core inside the sleeve so there are no hollow gaps at oblique angles
    const coreShape = createRoundedRectShape(innerW + 0.02, innerH + 0.02, 0.06);
    const coreDepth = 0.036;
    const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
      depth: coreDepth,
      bevelEnabled: false,
      curveSegments: 12,
    });
    coreGeo.translate(0, innerOffsetY, -coreDepth / 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.5,
      metalness: 0.15,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cardGroup.add(coreMesh);

    // 3. Front & Back printed ID card faces sitting cleanly inside the recessed plastic frame
    const cardFaceGeo = createNormalizedRoundedCardGeo(innerW, innerH, 0.055);
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.36,
      metalness: 0.06,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.36,
      metalness: 0.06,
    });

    const frontCardMesh = new THREE.Mesh(cardFaceGeo, frontMat);
    frontCardMesh.position.set(0, innerOffsetY, coreDepth / 2 + 0.002);
    cardGroup.add(frontCardMesh);

    const backCardMesh = new THREE.Mesh(cardFaceGeo, backMat);
    backCardMesh.position.set(0, innerOffsetY, -coreDepth / 2 - 0.002);
    backCardMesh.rotation.y = Math.PI;
    cardGroup.add(backCardMesh);

    // 4. Clear glossy protective PVC plastic sleeve over front & back card windows
    const plasticFilmMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.075,
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.95,
      depthWrite: false,
    });

    const frontFilmMesh = new THREE.Mesh(cardFaceGeo, plasticFilmMat);
    frontFilmMesh.position.set(0, innerOffsetY, coreDepth / 2 + 0.007);
    cardGroup.add(frontFilmMesh);

    const backFilmMesh = new THREE.Mesh(cardFaceGeo, plasticFilmMat);
    backFilmMesh.position.set(0, innerOffsetY, -coreDepth / 2 - 0.007);
    backFilmMesh.rotation.y = Math.PI;
    cardGroup.add(backFilmMesh);

    // 5. Metallic Ring passing through the top punch slot & Rounded Metallic Clamp
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xdbe3ee,
      metalness: 0.92,
      roughness: 0.16,
    });
    const clampMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.86,
      roughness: 0.24,
    });

    // Ring loops directly through the horizontal slot at y = slotY + slotH / 2
    const slotCenterY = slotY + slotH / 2;
    const ringGeo = new THREE.TorusGeometry(0.135, 0.024, 16, 36);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    ringMesh.position.set(0, slotCenterY + 0.115, 0);
    ringMesh.rotation.y = Math.PI / 2 - 0.42;
    ringMesh.rotation.z = 0.08;
    cardGroup.add(ringMesh);

    // Rounded silver strap clamp gripping the top of the jump ring
    const clampShape = createRoundedRectShape(0.38, 0.22, 0.06);
    const clampDepth = 0.1;
    const clampGeo = new THREE.ExtrudeGeometry(clampShape, {
      depth: clampDepth,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
    });
    clampGeo.translate(0, 0, -clampDepth / 2);
    const clipMesh = new THREE.Mesh(clampGeo, clampMat);
    clipMesh.position.set(0, outerH / 2 + 0.18, 0);
    cardGroup.add(clipMesh);

    // Full-coverage invisible hit collider so clicking/tapping anywhere on the card works reliably
    const hitBoxGeo = new THREE.BoxGeometry(outerW + 0.16, outerH + 0.36, 0.28);
    const hitBoxMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const hitBoxMesh = new THREE.Mesh(hitBoxGeo, hitBoxMat);
    hitBoxMesh.position.set(0, 0.08, 0);
    cardGroup.add(hitBoxMesh);

    // Flat Woven Lanyard Strap extending all the way up past top of viewport
    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTex,
      roughness: 0.65,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    /** @type {any} */
    let strapMesh = null;

    const initialLayout = getRestLayout(width, camera);
    cardGroup.scale.setScalar(initialLayout.scale);
    const anchorTop = new THREE.Vector3(initialLayout.x, 6.2, -0.15);
    const restPos = new THREE.Vector3(initialLayout.x, initialLayout.y, 0);
    const pos = restPos.clone();
    const vel = new THREE.Vector3(0, 0, 0);
    let rotY = 0;
    let rotVelY = 0;
    let targetRotY = 0;
    let isFlipping = true;

    /**
     * @param {any} cardPos
     * @param {any} cardQuat
     * @param {number} spinAngle
     */
    const updateStrap = (cardPos, cardQuat, spinAngle) => {
      const cardScale = cardGroup.scale.x || 1;
      const buckleWorld = new THREE.Vector3(0, (outerH / 2 + 0.28) * cardScale, 0)
        .applyQuaternion(cardQuat)
        .add(cardPos);

      const mid1 = new THREE.Vector3(
        THREE.MathUtils.lerp(anchorTop.x, buckleWorld.x, 0.25),
        THREE.MathUtils.lerp(anchorTop.y, buckleWorld.y, 0.35),
        buckleWorld.z * 0.2 + 0.12
      );
      const mid2 = new THREE.Vector3(
        THREE.MathUtils.lerp(anchorTop.x, buckleWorld.x, 0.7),
        THREE.MathUtils.lerp(anchorTop.y, buckleWorld.y, 0.72),
        buckleWorld.z * 0.65 + 0.08
      );

      const curve = new THREE.CatmullRomCurve3([anchorTop, mid1, mid2, buckleWorld]);
      const geo = createFlatRibbonGeometry(curve, 36, 0.16 * cardScale, spinAngle);
      if (!strapMesh) {
        strapMesh = new THREE.Mesh(geo, strapMat);
        scene.add(strapMesh);
      } else {
        strapMesh.geometry.dispose();
        strapMesh.geometry = geo;
      }
    };

    let isPointerDownOnCard = false;
    let isDragging = false;
    let hasDragged = false;
    let pointerX = 0;
    let pointerY = 0;
    const dragOffset = new THREE.Vector3();
    let prevPointerX = 0;
    let downClientX = 0;
    let downClientY = 0;
    let downTapDir = 1;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hitPoint = new THREE.Vector3();

    const getInteractables = () => {
      const list = [hitBoxMesh, holderMesh, frontCardMesh, backCardMesh, clipMesh, ringMesh];
      if (strapMesh) list.push(strapMesh);
      return list;
    };

    /**
     * @param {number} clientX
     * @param {number} clientY
     */
    const isInsideCanvas = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        return false;
      }
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointerX = pointerNDC.x;
      pointerY = pointerNDC.y;
      return true;
    };

    /** @param {any} e */
    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') {
        return;
      }
      if (e.target instanceof Element && e.target.closest('button, a, input, textarea, nav')) {
        return;
      }
      if (!isInsideCanvas(e.clientX, e.clientY)) return;

      cardGroup.updateMatrixWorld(true);
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(getInteractables(), false);
      if (hits.length > 0) {
        isPointerDownOnCard = true;
        isDragging = false;
        hasDragged = false;
        downClientX = e.clientX;
        downClientY = e.clientY;
        downTapDir = hits[0].point.x < cardGroup.position.x ? -1 : 1;
        prevPointerX = pointerNDC.x;
        raycaster.ray.intersectPlane(dragPlane, hitPoint);
        dragOffset.copy(pos).sub(hitPoint);
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
      }
    };

    /** @param {any} e */
    const onPointerMove = (e) => {
      const inside = isInsideCanvas(e.clientX, e.clientY);
      if (isPointerDownOnCard) {
        const movePx = Math.hypot(e.clientX - downClientX, e.clientY - downClientY);
        if (!hasDragged && movePx > 12) {
          hasDragged = true;
          isDragging = true;
          isFlipping = false;
        }
        if (hasDragged) {
          raycaster.setFromCamera(pointerNDC, camera);
          if (raycaster.ray.intersectPlane(dragPlane, hitPoint)) {
            const target = hitPoint.clone().add(dragOffset);
            vel.copy(target).sub(pos).multiplyScalar(0.38);
            pos.copy(target);
            const deltaX = pointerNDC.x - prevPointerX;
            rotVelY = rotVelY * 0.55 + deltaX * 9.5;
            rotY += deltaX * 5.2;
            prevPointerX = pointerNDC.x;
          }
        }
      } else if (inside) {
        if (e.target instanceof Element && e.target.closest('button, a, nav')) {
          document.body.style.cursor = '';
          return;
        }
        cardGroup.updateMatrixWorld(true);
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(getInteractables(), false);
        document.body.style.cursor = hits.length > 0 ? 'pointer' : '';
      } else {
        document.body.style.cursor = '';
      }
    };

    const onPointerUp = () => {
      if (!isPointerDownOnCard) return;
      isPointerDownOnCard = false;
      isDragging = false;

      if (!hasDragged) {
        const baseStep = isFlipping
          ? Math.round(targetRotY / Math.PI)
          : Math.round(rotY / Math.PI);
        targetRotY = (baseStep + downTapDir) * Math.PI;
        // Subtle physical push & pendulum recoil where tapped
        vel.x -= downTapDir * 0.035;
        vel.z -= 0.025;
        rotVelY = downTapDir * 0.025;
        isFlipping = true;
      }

      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const size = getSize();
      width = size.w;
      height = size.h;
      camera.aspect = width / height;
      camera.position.z = getCameraZ(width, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      const layout = getRestLayout(width, camera);
      cardGroup.scale.setScalar(layout.scale);
      anchorTop.x = layout.x;
      restPos.set(layout.x, layout.y, 0);
    };
    window.addEventListener('resize', handleResize);

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    const spacerEl = container.parentElement?.querySelector('.hero-lanyard-spacer');
    if (spacerEl) resizeObserver.observe(spacerEl);

    /** @type {number} */
    let animId;
    const startTime = performance.now();
    let lastTime = startTime;

    const animate = () => {
      const now = performance.now();
      const t = (now - startTime) * 0.001;
      const dt60 = THREE.MathUtils.clamp((now - lastTime) * 0.06, 0.2, 2.2);
      lastTime = now;

      if (!isDragging) {
        const springK = 0.06;
        const damping = 0.91;
        const targetX = restPos.x + Math.sin(t * 0.85) * 0.045 + pointerX * 0.06;
        const targetY = restPos.y + Math.cos(t * 1.15) * 0.028 + pointerY * 0.035;

        vel.x += (targetX - pos.x) * springK;
        vel.y += (targetY - pos.y) * springK;
        vel.z += (restPos.z - pos.z) * springK;
        vel.multiplyScalar(damping);
        pos.add(vel);

        if (isFlipping) {
          // Gentle organic sway as if the hanging card is lightly catching air
          const idleSway =
            Math.sin(t * 0.9) * 0.11 + Math.sin(t * 0.42) * 0.04 + pointerX * 0.14;
          const goalY = targetRotY + idleSway;
          const accel = (goalY - rotY) * 0.02;
          rotVelY = (rotVelY + accel * dt60) * Math.pow(0.87, dt60);
          rotY += rotVelY * dt60;
        } else {
          rotY += rotVelY * dt60;
          rotVelY *= Math.pow(0.94, dt60);

          if (Math.abs(rotVelY) < 0.015) {
            targetRotY = Math.round(rotY / Math.PI) * Math.PI;
            isFlipping = true;
          }
        }
      } else {
        rotY += rotVelY * 0.08 * dt60;
        rotVelY *= Math.pow(0.94, dt60);
      }

      cardGroup.position.copy(pos);
      const dx = pos.x - anchorTop.x;
      cardGroup.rotation.z = THREE.MathUtils.clamp(
        -dx * 0.18 - vel.x * 0.35 + Math.sin(t * 0.85) * 0.018,
        -0.5,
        0.5
      );
      cardGroup.rotation.x = THREE.MathUtils.clamp(
        vel.y * 0.28 + Math.cos(t * 1.1) * 0.015 + pointerY * 0.05,
        -0.35,
        0.35
      );
      cardGroup.rotation.y = rotY;

      updateStrap(cardGroup.position, cardGroup.quaternion, rotY);
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', handleResize);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';

      hitBoxGeo.dispose();
      hitBoxMat.dispose();
      holderGeo.dispose();
      holderMat.dispose();
      rimLineGeo.dispose();
      rimLineMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cardFaceGeo.dispose();
      ringGeo.dispose();
      clampGeo.dispose();
      frontMat.dispose();
      backMat.dispose();
      plasticFilmMat.dispose();
      frontTex.dispose();
      backTex.dispose();
      strapTex.dispose();
      strapMat.dispose();
      metalMat.dispose();
      clampMat.dispose();
      if (strapMesh) strapMesh.geometry.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="lanyard-stage"
      role="region"
      aria-label="Interactive 3D Lanyard"
      ref={containerRef}
    />
  );
}