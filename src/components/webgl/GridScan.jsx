import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { gridScanVertex, gridScanFragment } from './shaders.js'
import { runtime } from '../../lib/runtime.js'

/**
 * <GridScan /> — ambient background layer (React Bits "Grid Scan" pattern,
 * re-implemented as a native R3F component so it shares the scene's WebGL
 * context instead of spinning up a second one).
 *
 * Drop it inside any <Canvas>. It renders first (renderOrder -1), ignores the
 * camera and depth buffer, and costs a single full-screen draw call.
 */
export default function GridScan({
    background = '#060708',
    lineColor = '#1f242b',
    scanColor = '#69db1d',
    intensity = 1,
    travelPerViewport = 2.4,
})
{
    const material = useRef()
    const size = useThree((state) => state.size)
    const dpr = useThree((state) => state.viewport.dpr)
    const travel = useRef(0)
    const time = useRef(0)

    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uTravel: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uBg: { value: new THREE.Color(background) },
        uLine: { value: new THREE.Color(lineColor) },
        uScan: { value: new THREE.Color(scanColor) },
        uIntensity: { value: intensity },
    }), [])

    useFrame((_, delta) =>
    {
        const u = material.current?.uniforms
        if(!u) return
        const dt = Math.min(delta, 1 / 20)

        u.uBg.value.set(background)
        u.uLine.value.set(lineColor)
        u.uScan.value.set(scanColor)
        u.uIntensity.value = intensity
        u.uResolution.value.set(size.width * dpr, size.height * dpr)

        if(!runtime.reducedMotion) time.current += dt
        u.uTime.value = time.current

        // Scroll = forward travel down the tunnel, eased
        const targetTravel = (runtime.scrollY / runtime.viewportHeight) * travelPerViewport
        travel.current = THREE.MathUtils.damp(travel.current, targetTravel, 4, dt)
        u.uTravel.value = travel.current
    })

    return (
        <mesh renderOrder={ -1 } frustumCulled={ false }>
            <planeGeometry args={ [ 2, 2 ] } />
            <shaderMaterial
                ref={ material }
                vertexShader={ gridScanVertex }
                fragmentShader={ gridScanFragment }
                uniforms={ uniforms }
                depthTest={ false }
                depthWrite={ false }
            />
        </mesh>
    )
}
