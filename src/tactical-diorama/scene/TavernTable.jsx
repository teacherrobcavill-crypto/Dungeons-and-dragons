import { useMemo, useEffect } from 'react';
import { createWalnutDataTexture } from './proceduralTextures.js';

/**
 * Recessed dark varnished walnut tavern table framing the [-6, +6] 12x12 battlefield.
 * Warm `#3b2314` / `#4a2c18` walnut wood grain with brass trim and wide 1.85-unit upper ledges.
 */
export function TavernTable() {
  const woodTexture = useMemo(() => createWalnutDataTexture(256), []);

  useEffect(() => {
    return () => {
      woodTexture?.dispose();
    };
  }, [woodTexture]);

  const backRimWidth = 1.85;
  const frontRimWidth = 1.15;

  const rimTopY = 0.45;
  const rimBottomY = -0.5;
  const rimHeight = rimTopY - rimBottomY;
  const rimCenterY = (rimTopY + rimBottomY) / 2;

  const minOuter = -6 - backRimWidth;
  const maxOuter = 6 + frontRimWidth;
  const totalSpan = maxOuter - minOuter;
  const spanCenter = (minOuter + maxOuter) / 2;

  const backRailCenter = -6 - backRimWidth / 2;
  const frontRailCenter = 6 + frontRimWidth / 2;

  const cornerPlates = [
    { pos: [backRailCenter, rimTopY + 0.012, backRailCenter], w: backRimWidth * 0.86, d: backRimWidth * 0.86 },
    { pos: [frontRailCenter, rimTopY + 0.012, backRailCenter], w: frontRimWidth * 0.86, d: backRimWidth * 0.86 },
    { pos: [backRailCenter, rimTopY + 0.012, frontRailCenter], w: backRimWidth * 0.86, d: frontRimWidth * 0.86 },
    { pos: [frontRailCenter, rimTopY + 0.012, frontRailCenter], w: frontRimWidth * 0.86, d: frontRimWidth * 0.86 },
  ];

  return (
    <group name="tavern-table">
      {/* Upper-Right Warm Varnished Walnut Ledge (z = -7.85 .. -6.0) */}
      <mesh position={[spanCenter, rimCenterY, backRailCenter]} castShadow receiveShadow>
        <boxGeometry args={[totalSpan, rimHeight, backRimWidth]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#f3c8a2"
          emissive="#241207"
          emissiveIntensity={0.42}
          roughness={0.5}
          metalness={0.14}
        />
      </mesh>

      {/* Lower-Left Warm Walnut Rail (z = +6.0 .. +7.15) */}
      <mesh position={[spanCenter, rimCenterY, frontRailCenter]} castShadow receiveShadow>
        <boxGeometry args={[totalSpan, rimHeight, frontRimWidth]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#eab990"
          emissive="#211006"
          emissiveIntensity={0.38}
          roughness={0.52}
          metalness={0.14}
        />
      </mesh>

      {/* Upper-Left Warm Varnished Walnut Ledge (x = -7.85 .. -6.0) */}
      <mesh position={[backRailCenter, rimCenterY, 0]} castShadow receiveShadow>
        <boxGeometry args={[backRimWidth, rimHeight, 12]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#f3c8a2"
          emissive="#241207"
          emissiveIntensity={0.42}
          roughness={0.5}
          metalness={0.14}
        />
      </mesh>

      {/* Lower-Right Warm Walnut Rail (x = +6.0 .. +7.15) */}
      <mesh position={[frontRailCenter, rimCenterY, 0]} castShadow receiveShadow>
        <boxGeometry args={[frontRimWidth, rimHeight, 12]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#eab990"
          emissive="#211006"
          emissiveIntensity={0.38}
          roughness={0.52}
          metalness={0.14}
        />
      </mesh>

      {/* Inner Recessed Brass Inlay Lip along [-6, +6] */}
      <mesh position={[0, rimTopY + 0.008, -6.04]} receiveShadow>
        <boxGeometry args={[12.16, 0.026, 0.08]} />
        <meshStandardMaterial color="#b58945" roughness={0.35} metalness={0.74} />
      </mesh>
      <mesh position={[0, rimTopY + 0.008, 6.04]} receiveShadow>
        <boxGeometry args={[12.16, 0.026, 0.08]} />
        <meshStandardMaterial color="#b58945" roughness={0.35} metalness={0.74} />
      </mesh>
      <mesh position={[-6.04, rimTopY + 0.008, 0]} receiveShadow>
        <boxGeometry args={[0.08, 0.026, 12.0]} />
        <meshStandardMaterial color="#b58945" roughness={0.35} metalness={0.74} />
      </mesh>
      <mesh position={[6.04, rimTopY + 0.008, 0]} receiveShadow>
        <boxGeometry args={[0.08, 0.026, 12.0]} />
        <meshStandardMaterial color="#b58945" roughness={0.35} metalness={0.74} />
      </mesh>

      {/* Aged Brass Corner Plates */}
      {cornerPlates.map((corner, idx) => (
        <mesh key={`brass-corner-${idx}`} position={corner.pos} receiveShadow>
          <boxGeometry args={[corner.w, 0.024, corner.d]} />
          <meshStandardMaterial color="#9c7338" roughness={0.38} metalness={0.76} />
        </mesh>
      ))}

      {/* Heavy Under-Board Walnut Slab */}
      <mesh position={[spanCenter, -0.68, spanCenter]} castShadow receiveShadow>
        <boxGeometry args={[totalSpan + 0.34, 0.36, totalSpan + 0.34]} />
        <meshStandardMaterial
          map={woodTexture}
          color="#78472a"
          emissive="#160a04"
          emissiveIntensity={0.35}
          roughness={0.55}
          metalness={0.08}
        />
      </mesh>
    </group>
  );
}

export default TavernTable;
