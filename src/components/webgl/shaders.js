/**
 * GLSL sources for the spatial layer.
 */

export const gridScanVertex = /* glsl */ `
    varying vec2 vUv;
    void main()
    {
        vUv = uv;
        // Clip-space quad: ignore camera entirely, sit at the far plane.
        gl_Position = vec4(position.xy, 0.9999, 1.0);
    }
`

export const gridScanFragment = /* glsl */ `
    precision highp float;

    uniform float uTime;
    uniform float uTravel;
    uniform vec2  uResolution;
    uniform vec3  uBg;
    uniform vec3  uLine;
    uniform vec3  uScan;
    uniform float uIntensity;

    varying vec2 vUv;

    // Cheap hash for dithering (kills 8-bit banding in the dark gradients)
    float hash(vec2 p)
    {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
    }

    // Anti-aliased grid. Returns 0 → 1 line coverage.
    float grid(vec2 coord, float thickness)
    {
        vec2 d = fwidth(coord);
        vec2 g = abs(fract(coord - 0.5) - 0.5) / max(d, vec2(1e-4));
        float line = min(g.x, g.y);
        return 1.0 - min(line / thickness, 1.0);
    }

    // Shade one plane of the tunnel (floor when side = -1, ceiling when side = +1)
    vec3 plane(vec3 ro, vec3 rd, float side, out float hitMask)
    {
        hitMask = 0.0;
        float denom = rd.y * side;
        if(denom <= 0.0) return vec3(0.0);

        float height = side < 0.0 ? 1.0 : 1.6;
        float t = height / denom;
        vec3 hit = ro + rd * t;
        hitMask = 1.0;

        vec2 coord = hit.xz * 0.9;
        coord.y += uTravel;

        float minor = grid(coord, 1.0);
        float major = grid(coord / 5.0, 1.4);

        // Distance fog — far lines dissolve instead of aliasing into moiré
        float fog = exp(-t * 0.085);
        float lines = (minor * 0.35 + major * 0.9) * fog;

        // Depth scan: a pulse travelling away from the viewer
        float scanZ = mod(uTime * 6.0, 48.0);
        float scanDist = abs(t - scanZ);
        float scan = exp(-scanDist * 1.4) * fog;
        float scanLines = scan * (minor * 0.8 + major) * 2.2;
        float scanWash = scan * 0.06;

        // Centre lane accent along the travel axis
        float lane = (1.0 - smoothstep(0.0, fwidth(hit.x) * 1.5, abs(hit.x))) * fog * 0.6;

        vec3 col = uLine * lines + uScan * (scanLines + scanWash) + uLine * lane;
        return col * (side < 0.0 ? 1.0 : 0.45);
    }

    void main()
    {
        vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / uResolution.y;

        vec3 ro = vec3(0.0, 0.0, 0.0);
        vec3 rd = normalize(vec3(p.x, p.y + 0.06, 1.35));

        float floorMask, ceilMask;
        vec3 col = uBg;
        col += plane(ro, rd, -1.0, floorMask) * uIntensity;
        col += plane(ro, rd,  1.0, ceilMask) * uIntensity;

        // Horizon glow where the tunnel converges
        float horizon = exp(-abs(rd.y) * 22.0);
        col += uScan * horizon * 0.035 * uIntensity;
        col += uLine * horizon * 0.05 * uIntensity;

        // Vignette
        vec2 q = vUv - 0.5;
        col *= 1.0 - dot(q, q) * 1.35;

        // Dither
        col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
    }
`

/* --------------------------------------------------------------------------
   PolySphere — Barycentric anti-aliased wireframe + slightly reflective
   dark dielectric/metallic facet shader for POLY_SPHERE.glb.
   -------------------------------------------------------------------------- */

export const polySphereVertex = /* glsl */ `
    attribute vec3 aBarycentric;

    varying vec3 vBarycentric;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    varying vec3 vPosW;

    void main()
    {
        vBarycentric = aBarycentric;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vPosW = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
`

export const polySphereFragment = /* glsl */ `
    precision highp float;

    uniform vec3  uBaseColor;
    uniform vec3  uWireColor;
    uniform vec3  uSignalColor;
    uniform float uWireWidth;
    uniform float uReflectivity;
    uniform float uOpacity;

    varying vec3 vBarycentric;
    varying vec3 vNormalW;
    varying vec3 vViewDir;
    varying vec3 vPosW;

    void main()
    {
        vec3 N = normalize(vNormalW);
        if(!gl_FrontFacing) N = -N;
        vec3 V = normalize(vViewDir);
        vec3 R = reflect(-V, N);

        // Derivative-based screen-space wireframe mask
        vec3 fw = fwidth(vBarycentric);
        vec3 edgeDist = smoothstep(vec3(0.0), fw * uWireWidth, vBarycentric);
        float wire = 1.0 - min(min(edgeDist.x, edgeDist.y), edgeDist.z);

        // Schlick Fresnel approximation (F0 = 0.06 for dark coated alloy)
        float NoV = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.06 + (1.0 - 0.06) * pow(1.0 - NoV, 3.2);

        // Analytic studio environment reflection (overhead softbox + horizon band + rim)
        vec3 keyDir  = normalize(vec3(0.45, 0.78, 0.42));
        vec3 fillDir = normalize(vec3(-0.62, -0.25, 0.74));

        float specKey  = pow(max(dot(R, keyDir), 0.0), 36.0);
        float specFill = pow(max(dot(R, fillDir), 0.0), 18.0);
        float envBand  = exp(-abs(R.y - 0.18) * 6.5) * 0.28 + smoothstep(-0.4, 0.9, R.y) * 0.14;

        float diffKey = max(dot(N, keyDir), 0.0) * 0.35 + 0.65;

        // Slightly reflective facet interior
        vec3 envColor = mix(vec3(0.11, 0.13, 0.16), vec3(0.75, 0.80, 0.78), clamp(R.y * 0.5 + 0.5, 0.0, 1.0));
        vec3 surface = uBaseColor * diffKey;
        surface += envColor * (envBand + fresnel * 0.55) * uReflectivity;
        surface += vec3(0.92, 0.95, 0.93) * specKey * 0.55 * uReflectivity;
        surface += uSignalColor * (specFill * 0.22 + fresnel * 0.18) * uReflectivity;

        // Wireframe line with subtle specular catch
        vec3 wireCol = mix(uWireColor * 0.55, uWireColor, clamp(diffKey + fresnel * 0.6, 0.0, 1.0));
        wireCol += uSignalColor * (fresnel * 0.45 + specKey * 0.5);

        vec3 finalColor = mix(surface, wireCol, wire);
        float alpha = mix(0.74 + fresnel * 0.18, 0.96, wire) * uOpacity;

        gl_FragColor = vec4(finalColor, alpha);
        #include <colorspace_fragment>
    }
`
