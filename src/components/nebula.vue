<template>
  <div
    aria-hidden="true"
    class="nebula"
    @pointerleave="onPointerLeave"
    @pointermove="onPointerMove"
  >
    <svg class="reticle" fill="none" viewBox="0 0 300 240">
      <line
        stroke="currentColor"
        stroke-dasharray="2 3"
        stroke-width="1"
        x1="22"
        x2="54"
        y1="120"
        y2="120"
      />
      <line
        stroke="currentColor"
        stroke-dasharray="2 3"
        stroke-width="1"
        x1="246"
        x2="278"
        y1="120"
        y2="120"
      />
      <line
        stroke="currentColor"
        stroke-width="1"
        x1="150"
        x2="150"
        y1="14"
        y2="34"
      />
      <line
        stroke="currentColor"
        stroke-width="1"
        x1="150"
        x2="150"
        y1="206"
        y2="226"
      />
      <path d="M16 26V16H26" stroke="currentColor" stroke-width="1.2" />
      <path d="M274 16H284V26" stroke="currentColor" stroke-width="1.2" />
      <path d="M16 214V224H26" stroke="currentColor" stroke-width="1.2" />
      <path d="M274 224H284V214" stroke="currentColor" stroke-width="1.2" />
    </svg>

    <canvas
      ref="orbCanvas"
      class="orb-canvas"
    />
  </div>
</template>

<script setup lang="ts">
  import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
  import { useAppStore } from '@/stores/app'

  interface SphereNode {
    bx: number
    by: number
    bz: number
    phase: number
    role: 'signal' | 'teal' | 'aurora' | 'core'
    size: number
  }

  interface ProjectedNode {
    x: number
    y: number
    z: number
    scale: number
    role: SphereNode['role']
    size: number
  }

  interface OrbitSpec {
    rx: number
    ry: number
    tiltX: number
    tiltZ: number
    speed: number
    colorKey: 'teal' | 'signal'
    phaseOffset: number
  }

  interface OrbitSample {
    x: number
    y: number
    z: number
    scale: number
  }

  interface ThemePalette {
    signal: string
    teal: string
    aurora: string
    core: string
    meshAlpha: number
    ringAlpha: number
    glowInner: string
    glowMid: string
    glowAccent: string
    satelliteHead: string
  }

  const WIDTH = 300
  const HEIGHT = 240
  const CX = WIDTH / 2
  const CY = HEIGHT / 2
  const SPHERE_RADIUS = 66
  const FOCAL_LENGTH = 360
  const NODE_COUNT = 150

  const appStore = useAppStore()
  const orbCanvas = ref<HTMLCanvasElement | null>(null)

  let rafId = 0
  let targetTiltX = 0
  let targetTiltY = 0
  let currentTiltX = 0
  let currentTiltY = 0
  let time = 0

  const prefersReducedMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const DARK_PALETTE: ThemePalette = {
    signal: '124, 140, 255',
    teal: '62, 230, 200',
    aurora: '255, 92, 154',
    core: '238, 240, 248',
    meshAlpha: 0.2,
    ringAlpha: 0.34,
    glowInner: 'rgba(124, 140, 255, 0.24)',
    glowMid: 'rgba(62, 230, 200, 0.10)',
    glowAccent: 'rgba(255, 92, 154, 0.08)',
    satelliteHead: '255, 255, 255',
  }

  const LIGHT_PALETTE: ThemePalette = {
    signal: '60, 80, 224',
    teal: '12, 143, 122',
    aurora: '214, 45, 115',
    core: '15, 21, 41',
    meshAlpha: 0.16,
    ringAlpha: 0.28,
    glowInner: 'rgba(60, 80, 224, 0.14)',
    glowMid: 'rgba(12, 143, 122, 0.09)',
    glowAccent: 'rgba(214, 45, 115, 0.06)',
    satelliteHead: '15, 21, 41',
  }

  const ORBITS: OrbitSpec[] = [
    {
      rx: 108,
      ry: 38,
      tiltX: 0.42,
      tiltZ: -0.34,
      speed: 0.92,
      colorKey: 'teal',
      phaseOffset: 0.6,
    },
    {
      rx: 92,
      ry: 34,
      tiltX: -0.5,
      tiltZ: 0.48,
      speed: -0.68,
      colorKey: 'signal',
      phaseOffset: 3.4,
    },
  ]

  const createFibonacciNodes = (): SphereNode[] => {
    const nodes: SphereNode[] = []
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      const x = Math.cos(theta) * r
      const z = Math.sin(theta) * r

      let role: SphereNode['role'] = 'signal'
      if (i % 8 === 0) {
        role = 'aurora'
      } else if (i % 3 === 0) {
        role = 'teal'
      } else if (i % 5 === 0) {
        role = 'core'
      }

      nodes.push({
        bx: x,
        by: y,
        bz: z,
        phase: i * 0.37,
        role,
        size: role === 'aurora' || role === 'teal' ? 2.15 : 1.55,
      })
    }
    return nodes
  }

  const nodes = createFibonacciNodes()

  const rotatePoint = (
    x: number,
    y: number,
    z: number,
    rotX: number,
    rotY: number,
  ): { x: number; y: number; z: number } => {
    const cosY = Math.cos(rotY)
    const sinY = Math.sin(rotY)
    const x1 = x * cosY - z * sinY
    const z1 = x * sinY + z * cosY

    const cosX = Math.cos(rotX)
    const sinX = Math.sin(rotX)
    const y2 = y * cosX - z1 * sinX
    const z2 = y * sinX + z1 * cosX

    return { x: x1, y: y2, z: z2 }
  }

  const projectPoint = (x: number, y: number, z: number): { sx: number; sy: number; scale: number } => {
    const scale = FOCAL_LENGTH / (FOCAL_LENGTH - z)
    return {
      sx: CX + x * scale,
      sy: CY + y * scale,
      scale,
    }
  }

  const computeOrbitSample = (
    orbit: OrbitSpec,
    angle: number,
    tiltOffsetX: number,
    tiltOffsetY: number,
  ): OrbitSample => {
    const lx = Math.cos(angle) * orbit.rx
    const lz = Math.sin(angle) * orbit.ry

    const cosZ = Math.cos(orbit.tiltZ)
    const sinZ = Math.sin(orbit.tiltZ)
    const x1 = lx * cosZ
    const y1 = lx * sinZ
    const z1 = lz

    const cosX = Math.cos(orbit.tiltX)
    const sinX = Math.sin(orbit.tiltX)
    const y2 = y1 * cosX - z1 * sinX
    const z2 = y1 * sinX + z1 * cosX

    const world = rotatePoint(x1, y2, z2, tiltOffsetX * 0.45, tiltOffsetY * 0.45)
    const proj = projectPoint(world.x, world.y, world.z)

    return {
      x: proj.sx,
      y: proj.sy,
      z: world.z,
      scale: proj.scale,
    }
  }

  const colorForRole = (palette: ThemePalette, role: SphereNode['role']): string => {
    switch (role) {
      case 'teal':
        return palette.teal
      case 'aurora':
        return palette.aurora
      case 'core':
        return palette.core
      case 'signal':
      default:
        return palette.signal
    }
  }

  const drawOrbitLayer = (
    ctx: CanvasRenderingContext2D,
    orbit: OrbitSpec,
    palette: ThemePalette,
    frontLayer: boolean,
    tiltOffsetX: number,
    tiltOffsetY: number,
  ): void => {
    const steps = 72
    const rgb = orbit.colorKey === 'teal' ? palette.teal : palette.signal
    ctx.lineWidth = frontLayer ? 1.15 : 0.85

    let prev: OrbitSample | null = null
    for (let i = 0; i <= steps; i++) {
      const angle = (i / steps) * Math.PI * 2
      const sample = computeOrbitSample(orbit, angle, tiltOffsetX, tiltOffsetY)
      const isFront = sample.z >= 0

      if (prev && isFront === frontLayer) {
        const depthAlpha = frontLayer
          ? palette.ringAlpha
          : palette.ringAlpha * 0.38
        ctx.strokeStyle = `rgba(${rgb}, ${depthAlpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(prev.x, prev.y)
        ctx.lineTo(sample.x, sample.y)
        ctx.stroke()
      }
      prev = sample
    }

    // Satellite head + fading orbital arc trail
    const satAngle = orbit.phaseOffset + time * orbit.speed
    const head = computeOrbitSample(orbit, satAngle, tiltOffsetX, tiltOffsetY)
    const headIsFront = head.z >= 0

    if (headIsFront === frontLayer) {
      const trailSegments = 14
      const trailSpan = 0.72
      const dir = orbit.speed >= 0 ? -1 : 1

      for (let s = 0; s < trailSegments; s++) {
        const t0 = satAngle + dir * (s / trailSegments) * trailSpan
        const t1 = satAngle + dir * ((s + 1) / trailSegments) * trailSpan
        const p0 = computeOrbitSample(orbit, t0, tiltOffsetX, tiltOffsetY)
        const p1 = computeOrbitSample(orbit, t1, tiltOffsetX, tiltOffsetY)
        const fade = (1 - s / trailSegments) * (frontLayer ? 0.78 : 0.25)

        ctx.strokeStyle = `rgba(${rgb}, ${fade.toFixed(3)})`
        ctx.lineWidth = (1 - s / trailSegments) * 2.1 + 0.4
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.stroke()
      }

      const haloRadius = frontLayer ? 10 : 6
      const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, haloRadius)
      halo.addColorStop(0, `rgba(${rgb}, ${frontLayer ? '0.85' : '0.32'})`)
      halo.addColorStop(1, `rgba(${rgb}, 0)`)
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(head.x, head.y, haloRadius, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = `rgba(${palette.satelliteHead}, ${frontLayer ? '0.96' : '0.45'})`
      ctx.beginPath()
      ctx.arc(head.x, head.y, frontLayer ? 2.4 : 1.7, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const drawAtmosphericBackdrop = (ctx: CanvasRenderingContext2D, palette: ThemePalette): void => {
    const baseGlow = ctx.createRadialGradient(CX, CY, 6, CX, CY, 114)
    baseGlow.addColorStop(0, palette.glowInner)
    baseGlow.addColorStop(0.5, palette.glowMid)
    baseGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = baseGlow
    ctx.beginPath()
    ctx.arc(CX, CY, 114, 0, Math.PI * 2)
    ctx.fill()

    const accentGlow = ctx.createRadialGradient(CX + 22, CY - 18, 2, CX + 22, CY - 18, 72)
    accentGlow.addColorStop(0, palette.glowAccent)
    accentGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = accentGlow
    ctx.beginPath()
    ctx.arc(CX + 22, CY - 18, 72, 0, Math.PI * 2)
    ctx.fill()
  }

  const drawSignalPulse = (ctx: CanvasRenderingContext2D, palette: ThemePalette): void => {
    const pulseProgress = (time * 0.22) % 1
    const radius = 34 + pulseProgress * 78
    const alpha = (1 - pulseProgress) * (1 - pulseProgress) * 0.34
    if (alpha <= 0.01) return

    ctx.strokeStyle = `rgba(${palette.teal}, ${alpha.toFixed(3)})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(CX, CY, radius, 0, Math.PI * 2)
    ctx.stroke()
  }

  const renderFrame = (): void => {
    const canvasEl = orbCanvas.value
    const ctx = canvasEl?.getContext('2d')
    if (!canvasEl || !ctx) return

    const palette = appStore.theme === 'light' ? LIGHT_PALETTE : DARK_PALETTE
    ctx.clearRect(0, 0, WIDTH, HEIGHT)

    // Smooth tilt easing
    currentTiltX += (targetTiltX - currentTiltX) * 0.08
    currentTiltY += (targetTiltY - currentTiltY) * 0.08

    const rotY = time * 0.28 + currentTiltY
    const rotX = 0.26 + Math.sin(time * 0.35) * 0.08 + currentTiltX

    drawAtmosphericBackdrop(ctx, palette)
    drawSignalPulse(ctx, palette)

    // 1) Back-half orbital rings behind the 3D orb
    for (const orbit of ORBITS) {
      drawOrbitLayer(ctx, orbit, palette, false, currentTiltX, currentTiltY)
    }

    // 2) Project and depth-sort 3D sphere lattice
    const projected: ProjectedNode[] = nodes.map(node => {
      const breath = 1 + Math.sin(time * 1.4 + node.phase) * 0.032
      const r = SPHERE_RADIUS * breath
      const world = rotatePoint(node.bx * r, node.by * r, node.bz * r, rotX, rotY)
      const proj = projectPoint(world.x, world.y, world.z)
      return {
        x: proj.sx,
        y: proj.sy,
        z: world.z,
        scale: proj.scale,
        role: node.role,
        size: node.size,
      }
    })

    projected.sort((a, b) => a.z - b.z)

    // 3) Subtle geodesic filaments between nearby front-facing nodes
    const frontNodes = projected.filter(n => n.z > -10)
    ctx.lineWidth = 0.65
    for (let i = 0; i < frontNodes.length; i++) {
      const a = frontNodes[i]
      for (let j = i + 1; j < frontNodes.length; j++) {
        const b = frontNodes[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const distSq = dx * dx + dy * dy
        if (distSq < 540) {
          const proximity = 1 - distSq / 540
          const depth = Math.min(1, ((a.z + b.z) * 0.5 + SPHERE_RADIUS) / (SPHERE_RADIUS * 1.8))
          const lineAlpha = proximity * depth * palette.meshAlpha
          ctx.strokeStyle = `rgba(${palette.signal}, ${lineAlpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    // 4) Depth-sorted particles with crisp luminance
    for (const p of projected) {
      const depthNorm = (p.z + SPHERE_RADIUS) / (SPHERE_RADIUS * 2)
      const alpha = Math.max(0.14, Math.min(0.96, 0.16 + depthNorm * 0.8))
      const rgb = colorForRole(palette, p.role)
      const radius = p.size * p.scale * (0.68 + depthNorm * 0.45)

      if (depthNorm > 0.68 && (p.role === 'teal' || p.role === 'aurora')) {
        const glowR = radius * 3.8
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR)
        glow.addColorStop(0, `rgba(${rgb}, ${(alpha * 0.42).toFixed(3)})`)
        glow.addColorStop(1, `rgba(${rgb}, 0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
      ctx.fill()
    }

    // 5) Front-half orbital rings & satellites wrapping in front of the orb
    for (const orbit of ORBITS) {
      drawOrbitLayer(ctx, orbit, palette, true, currentTiltX, currentTiltY)
    }
  }

  const animate = (): void => {
    time += 0.016
    renderFrame()
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate)
    }
  }

  const setupCanvas = (): void => {
    const canvasEl = orbCanvas.value
    if (!canvasEl) return
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1
    canvasEl.width = WIDTH * dpr
    canvasEl.height = HEIGHT * dpr
    const ctx = canvasEl.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const onPointerMove = (event: PointerEvent): void => {
    if (prefersReducedMotion) return
    const target = event.currentTarget as HTMLElement | null
    if (!target) return
    const rect = target.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    targetTiltY = nx * 0.75
    targetTiltX = -ny * 0.55
  }

  const onPointerLeave = (): void => {
    targetTiltX = 0
    targetTiltY = 0
  }

  watch(() => appStore.theme, () => {
    if (prefersReducedMotion) {
      renderFrame()
    }
  })

  onMounted(() => {
    setupCanvas()
    if (prefersReducedMotion) {
      time = 1.2
      renderFrame()
    } else {
      cancelAnimationFrame(rafId)
      animate()
    }
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(rafId)
  })
</script>

<style scoped>
.nebula {
  width: 300px;
  height: 240px;
  margin: 0 auto 24px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
}

.reticle {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  color: var(--hairline-strong);
  pointer-events: none;
}

.orb-canvas {
  width: 300px;
  height: 240px;
  display: block;
  position: relative;
  z-index: 1;
}
</style>
