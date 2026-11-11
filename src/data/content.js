/**
 * Constantin George Tănase, personal portfolio payload.
 * Single source of truth for all site copy.
 * Punctuation rule: zero dashes or hyphens in visible copy; use only normal commas and Oxford commas.
 */

export const studio = {
    name: 'Constantin George',
    legalName: 'Constantin George Tănase',
    venture: 'PolyFlow SRL (CAEN 7022)',
    founder: 'Constantin George Tănase',
    registeredOffice: 'Bucharest & Voluntari, Ilfov, Romania',
    caen: '7022',
    base: 'Bucharest, RO',
    email: 'office@polyflow.ro',
    tagline: 'Systems engineer, creative technologist, and WebGL architect.',
    intro:
        'I am Constantin George Tănase, a 20 year old engineer based in Bucharest studying Economic Informatics at ASE. I work across C++ and Rust systems programming, real time WebGL and GLSL graphics, local LLM inference, and commercial B2B execution through my studio, PolyFlow SRL.',
}

/** Main routing targets, consumed by <FlowingMenu /> and the hash router. */
export const navigation = [
    { id: 'work', label: 'Work', index: '01', marquee: 'PolyFlow SRL, Navyk SY 62, and BCR Machine Learning' },
    { id: 'services', label: 'Capabilities', index: '02', marquee: 'WebGL 2, GLSL Shaders, C++, Rust, and Local LLMs' },
    { id: 'founder', label: 'About', index: '03', marquee: 'Constantin George Tănase, Bucharest, ASE Economic Informatics' },
    { id: 'process', label: 'Methodology', index: '04', marquee: 'Architecture, Pipeline Engineering, Profiling, and Delivery' },
    { id: 'contact', label: 'Contact', index: '05', marquee: 'Bucharest, Romania, Direct Engineering & Consulting' },
]

/** Selected work and experience, consumed by the Work <OptionWheel />. */
export const caseStudies = [
    {
        id: 'polyflow',
        kind: 'Current venture',
        client: 'PolyFlow SRL',
        sector: 'Founder & Lead Architect',
        title: 'Real time 3D configurators, CAD decimation pipelines, and custom GLSL shaders',
        summary:
            'Founded and operate my own specialized studio in Voluntari, Ilfov (CAEN 7022), where I architect browser native 3D product configurators, exploded assembly viewers, and spatial web applications for European B2B manufacturers.',
        challenge:
            'Unoptimized STEP and Rhino 8 exports routinely exceed 15 million triangles, causing WebGL context loss, shader compilation stalls, and excessive VRAM allocation on client hardware.',
        build: [
            'Built automated geometry preparation pipelines converting NURBS surfaces to indexed glTF 2.0 buffers with Draco and Meshopt quantization.',
            'Engineered scene graph restructuring, instanced draw call batching, and BVH accelerated raycasting for sub millisecond part picking.',
            'Wrote custom GLSL vertex and fragment shaders for PBR metallic roughness workflows, screen space derivative wireframes, and section clipping planes.',
            'Designed deterministic React Three Fiber state synchronization with DOM layout layers, maintaining 60 to 120 FPS frame pacing.',
        ],
        stack: [ 'Three.js', 'React Three Fiber', 'WebGL 2', 'GLSL', 'glTF 2.0 / Draco' ],
        groups: [ 'INGEST_CAD', 'DECIMATE', 'SHADER_PASS', 'SPATIAL_UI' ],
    },
    {
        id: 'navyk',
        kind: 'Case study',
        client: 'Navyk SRL',
        sector: 'Naval architecture',
        title: 'SY 62 sailing yacht, scroll synchronized structural assembly viewer',
        summary:
            'Engineered a commercial WebGL prototype of the SY 62 sailing yacht, synchronizing scroll progress with multi axis rigid body translation across hull, deck, keel, and rig assemblies.',
        challenge:
            'Naval architectural files from Rhino 8 (.3dm) and STEP formats contain dense production lofting, internal fasteners, and unmerged surface patches that exceed browser GPU vertex budgets.',
        build: [
            'Ingested native Rhino 8 .3dm and STEP geometry, stripping hidden internal bulkheads and retessellating curved hull surfaces to preserve silhouette curvature.',
            'Applied component polygon decimation and normal map baking, reducing triangle counts while preventing shading artifacts along hard chines.',
            'Organized the scene hierarchy into addressable node groups, including GRP_HULL, GRP_DECK, GRP_KEEL, and GRP_RIG, with local pivot matrices.',
            'Implemented damped scroll interpolation and camera frustum framing in Three.js and WebGL without external plugins.',
        ],
        stack: [ 'Three.js', 'WebGL 2', 'Rhino 8', 'STEP', 'GLSL' ],
        groups: [ 'GRP_HULL', 'GRP_DECK', 'GRP_KEEL', 'GRP_RIG' ],
    },
    {
        id: 'bcr',
        kind: 'Prior experience',
        client: 'Banca Comercială Română',
        sector: 'ML Intern',
        title: 'Multivariate linear regression models for compensation forecasting',
        summary:
            'Developed supervised regression pipelines in Python during my machine learning internship at Banca Comercială Română, modeling compensation bands across internal job grades, tenure, and market benchmarks.',
        challenge:
            'Financial compensation datasets exhibit high multicollinearity, skewed salary distributions, and strict auditability requirements where opaque ensemble models cannot be approved by risk and compliance teams.',
        build: [
            'Engineered feature preprocessing pipelines in Python, handling categorical encoding, outlier winsorization, and Variance Inflation Factor (VIF) filtering.',
            'Trained and validated Ordinary Least Squares (OLS) and L2 regularized Ridge regression models with k fold cross validation and residual diagnostics.',
            'Delivered standardized coefficient tables, significance diagnostics, and confidence intervals for internal audit and compensation committee review.',
        ],
        stack: [ 'Python', 'OLS / Ridge Regression', 'Statistical Modeling' ],
        groups: [ 'PREPROCESS', 'VIF_FILTER', 'OLS_RIDGE', 'AUDIT_EXPORT' ],
    },
]

/** Personal engineering capabilities, consumed by the Capabilities <OptionWheel />. */
export const services = [
    {
        id: 'configurators',
        code: 'C01',
        title: 'WebGL & R3F architecture',
        body:
            'I build browser native 3D configurators, interactive product viewers, and spatial interfaces with live geometry switching, PBR material graphs, and deterministic state serialization.',
        deliverables: [ 'React Three Fiber scene graphs', 'KTX2 & Draco asset streaming', '60 to 120 FPS frame budgeting' ],
    },
    {
        id: 'shaders',
        code: 'C02',
        title: 'Custom GLSL shaders',
        body:
            'I write custom vertex and fragment shaders in GLSL for screen space derivative wireframes, Fresnel dielectric and metallic surfaces, stencil section planes, and procedural spatial backgrounds.',
        deliverables: [ 'Screen space fwidth() wireframes', 'Analytic lighting & Fresnel passes', 'Single draw call batching' ],
    },
    {
        id: 'pipelines',
        code: 'C03',
        title: 'CAD to glTF pipelines',
        body:
            'I convert heavy STEP, IGES, and Rhino 8 .3dm engineering assemblies into quantized, instanced glTF 2.0 buffers using quadric error metrics decimation and structural node grouping.',
        deliverables: [ 'NURBS tessellation & decimation', 'Hierarchy naming & pivot rigs', 'Draco, Meshopt, & KTX2 compression' ],
    },
    {
        id: 'systems',
        code: 'C04',
        title: 'C++, Rust, & local LLMs',
        body:
            'My foundation is in low level C++ and Rust programming, memory layout, and local LLM orchestration, building deterministic inference pipelines and performance critical tooling.',
        deliverables: [ 'C++ & Rust systems tooling', 'Local LLM inference & quantization', 'Data preprocessing & ML models' ],
    },
    {
        id: 'revenue',
        code: 'C05',
        title: 'Technical GTM & outbound',
        body:
            'Alongside engineering, I have built and led targeted B2B outbound systems across DACH and the UK, bridging deep technical product architecture with commercial execution.',
        deliverables: [ 'Technical B2B outbound systems', 'DACH & UK account targeting', 'Executive technical scoping' ],
    },
]

export const founder = {
    name: 'Constantin George Tănase',
    role: 'Systems Engineer, WebGL Architect, & Founder of PolyFlow SRL',
    age: 20,
    city: 'Bucharest',
    education: 'Economic Informatics, Bucharest University of Economic Studies (ASE)',
    statement:
        'I started in C++ and Rust, learning what memory allocation, cache locality, and frame budgets actually cost. From there I moved into machine learning at BCR, local LLM orchestration, and real time WebGL graphics, founding PolyFlow SRL to ship high craft 3D engineering for European B2B.',
    disciplines: [
        { label: 'Systems programming', value: 'C++, Rust, and memory conscious architecture' },
        { label: 'Graphics & WebGL', value: 'Three.js, React Three Fiber, GLSL, and CAD to glTF pipelines' },
        { label: 'AI & data systems', value: 'Local LLM inference, Python, and statistical regression' },
        { label: 'Commercial execution', value: 'Founder at PolyFlow SRL (CAEN 7022) and B2B GTM engineering' },
    ],
}

export const process = [
    {
        step: '01',
        title: 'Systems & CAD audit',
        body: 'I inspect native STEP, IGES, or Rhino assemblies and existing codebases, profile vertex counts and draw calls, and write a clear technical specification with explicit VRAM and frame time budgets.',
    },
    {
        step: '02',
        title: 'Pipeline & data prep',
        body: 'Source geometry is tessellated, decimated via quadric error metrics, grouped by assembly hierarchy, and compressed into quantized glTF 2.0 buffers.',
    },
    {
        step: '03',
        title: 'Shader & runtime build',
        body: 'I engineer the WebGL scene graph, custom GLSL shaders, camera rigs, and React interface layers in tandem, profiling weekly on desktop and mobile GPUs.',
    },
    {
        step: '04',
        title: 'Direct handover',
        body: 'You work directly with me from initial architecture to production deployment, receiving clean, documented code and repeatable asset build scripts.',
    },
]
