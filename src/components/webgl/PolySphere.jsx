import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import polySphereUrl from '../../POLY_SPHERE.glb?url'
import { polySphereVertex, polySphereFragment } from './shaders.js'
import { runtime } from '../../lib/runtime.js'

/**
 * <PolySphere /> — loads `src/POLY_SPHERE.glb`, bakes all 80 fractured icosphere
 * nodes into a single centered BufferGeometry with barycentric coordinates, and
 * renders it in 1 draw call using a slightly reflective wireframe GLSL shader.
 *
 * Motion profile:
 * - Stable, constant axial rotation.
 * - Very slight, damped angular acceleration when scrolling.
 */
export default function PolySphere({
    baseColor = '#0c0f14',
    wireColor = '#ffffff',
    signalColor = '#69db1d',
    wireWidth = 1.5,
    reflectivity = 0.90,
    opacity = 0.55,
}) {
    const { scene } = useGLTF(polySphereUrl)
    const meshRef = useRef()
    const spinBoost = useRef(0)
    const viewport = useThree((state) => state.viewport)

    const geometry = useMemo(() => {
        scene.updateMatrixWorld(true)
        const parts = []

        scene.traverse((node) => {
            if (!node.isMesh || !node.geometry) return
            const cloned = node.geometry.clone()
            cloned.applyMatrix4(node.matrixWorld)
            const nonIndexed = cloned.index ? cloned.toNonIndexed() : cloned
            // Keep only position & normal so mergeGeometries succeeds cleanly
            for (const key of Object.keys(nonIndexed.attributes)) {
                if (key !== 'position' && key !== 'normal') {
                    nonIndexed.deleteAttribute(key)
                }
            }
            parts.push(nonIndexed)
        })

        const merged = parts.length > 0
            ? mergeGeometries(parts, false)
            : new THREE.IcosahedronGeometry(1, 2).toNonIndexed()

        merged.computeBoundingSphere()
        merged.center()
        merged.computeBoundingSphere()

        const radius = merged.boundingSphere?.radius || 1
        const invRadius = 1 / radius
        merged.scale(invRadius, invRadius, invRadius)
        merged.computeVertexNormals()

        // Populate barycentric coordinates per triangle for anti-aliased GLSL wireframe
        const vertexCount = merged.attributes.position.count
        const bary = new Float32Array(vertexCount * 3)
        for (let i = 0; i < vertexCount; i += 3) {
            bary[i * 3 + 0] = 1; bary[i * 3 + 1] = 0; bary[i * 3 + 2] = 0
            bary[i * 3 + 3] = 0; bary[i * 3 + 4] = 1; bary[i * 3 + 5] = 0
            bary[i * 3 + 6] = 0; bary[i * 3 + 7] = 0; bary[i * 3 + 8] = 1
        }
        merged.setAttribute('aBarycentric', new THREE.BufferAttribute(bary, 3))

        return merged
    }, [scene])

    const material = useMemo(() => new THREE.ShaderMaterial({
        vertexShader: polySphereVertex,
        fragmentShader: polySphereFragment,
        transparent: true,
        depthWrite: true,
        depthTest: true,
        side: THREE.DoubleSide,
        uniforms: {
            uBaseColor: { value: new THREE.Color(baseColor) },
            uWireColor: { value: new THREE.Color(wireColor) },
            uSignalColor: { value: new THREE.Color(signalColor) },
            uWireWidth: { value: wireWidth },
            uReflectivity: { value: reflectivity },
            uOpacity: { value: opacity },
        },
    }), [baseColor, wireColor, signalColor, wireWidth, reflectivity, opacity])

    useFrame((_, delta) => {
        const mesh = meshRef.current
        if (!mesh) return
        const dt = Math.min(delta, 1 / 20)

        // Responsive scale so the sphere sits comfortably behind the centered layout
        const targetScale = viewport.aspect > 1.1 ? 0.775 : 0.59
        mesh.scale.setScalar(targetScale)

        if (runtime.reducedMotion) return

        // Very slight scroll-induced spin acceleration (strictly clamped)
        const targetBoost = Math.min(0.32, Math.abs(runtime.velocity) * 0.008)
        spinBoost.current = THREE.MathUtils.damp(spinBoost.current, targetBoost, 4.5, dt)

        const baseSpeedY = 0.16
        const baseSpeedX = 0.035

        mesh.rotation.y += (baseSpeedY + spinBoost.current) * dt
        mesh.rotation.x += (baseSpeedX + spinBoost.current * 0.2) * dt
    })

    return (
        <mesh
            ref={meshRef}
            geometry={geometry}
            material={material}
            position={[0, 0, 0]}
            rotation={[0.28, -0.45, 0.12]}
        />
    )
}

useGLTF.preload(polySphereUrl)
