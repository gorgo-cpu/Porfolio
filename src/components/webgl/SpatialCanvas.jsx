import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import GridScan from './GridScan.jsx'
import PolySphere from './PolySphere.jsx'

/**
 * <SpatialCanvas /> — the root WebGL layer (z-0).
 */
export default function SpatialCanvas()
{
    const [ dpr, setDpr ] = useState(1.5)

    return (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
            <Canvas
                dpr={ dpr }
                camera={ { fov: 35, near: 0.1, far: 100, position: [ 0, 0, 7 ] } }
                gl={ {
                    antialias: true,
                    alpha: false,
                    powerPreference: 'high-performance',
                    toneMapping: THREE.NoToneMapping,
                } }
                onCreated={ ({ gl }) => gl.setClearColor('#060708', 1) }
            >
                <PerformanceMonitor
                    onIncline={ () => setDpr(Math.min(2, window.devicePixelRatio)) }
                    onDecline={ () => setDpr(1) }
                    flipflops={ 3 }
                    onFallback={ () => setDpr(1) }
                />

                <GridScan />
                <Suspense fallback={ null }>
                    <PolySphere />
                </Suspense>
            </Canvas>
        </div>
    )
}
