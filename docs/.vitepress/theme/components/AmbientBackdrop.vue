<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const mouseX = ref(50)
const mouseY = ref(24)

function onMouseMove(e: MouseEvent) {
  mouseX.value = Math.round((e.clientX / window.innerWidth) * 100)
  mouseY.value = Math.round((e.clientY / window.innerHeight) * 100)
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <!-- Tasteful Monochrome Dynamic Studio Backdrop: micro dot-matrix, floating frosted glass rings, drifting studio orbs, and subtle pointer glow -->
  <div class="tz-ambient" aria-hidden="true">
    <!-- Interactive Subtle Warm Studio Spotlight -->
    <div
      class="tz-ambient-spotlight"
      :style="{
        background: `radial-gradient(620px circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.72), rgba(232,216,184,0.14) 38%, transparent 72%)`
      }"
    ></div>

    <!-- Fine Architectural Dot Matrix (Very low contrast so content stays clean) -->
    <div class="tz-ambient-dots"></div>

    <!-- Drifting Translucent Frosted Glass Orbs -->
    <div class="tz-float-orb tz-orb-a"></div>
    <div class="tz-float-orb tz-orb-b"></div>
    <div class="tz-float-orb tz-orb-c"></div>

    <!-- Rotating Minimalist Geometric Glass Rings -->
    <svg class="tz-ring tz-ring-1" viewBox="0 0 240 240" fill="none">
      <circle cx="120" cy="120" r="106" stroke="rgba(17,17,16,0.06)" stroke-width="1" stroke-dasharray="6 10"/>
      <circle cx="120" cy="120" r="76" stroke="rgba(168,131,70,0.11)" stroke-width="1"/>
      <circle cx="120" cy="14" r="3.5" fill="rgba(168,131,70,0.45)"/>
    </svg>

    <svg class="tz-ring tz-ring-2" viewBox="0 0 200 200" fill="none">
      <circle cx="100" cy="100" r="88" stroke="rgba(17,17,16,0.055)" stroke-width="1"/>
      <circle cx="100" cy="100" r="58" stroke="rgba(17,17,16,0.045)" stroke-width="1" stroke-dasharray="4 8"/>
      <circle cx="188" cy="100" r="3" fill="rgba(17,17,16,0.22)"/>
    </svg>

    <!-- Subtle Animated Light Ribbon -->
    <div class="tz-beam tz-beam-1"></div>
    <div class="tz-beam tz-beam-2"></div>
  </div>
</template>

<style scoped>
.tz-ambient {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.tz-ambient-spotlight {
  position: absolute;
  inset: 0;
  transition: background 120ms linear;
}

.tz-ambient-dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(17, 17, 16, 0.075) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.7), transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.7), transparent 100%);
  opacity: 0.65;
}

.tz-float-orb {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.85);
  box-shadow: inset 0 1px 12px rgba(255, 255, 255, 0.85), 0 20px 50px rgba(0, 0, 0, 0.045);
  will-change: transform;
}

.tz-orb-a {
  width: 240px;
  height: 240px;
  top: 10vh;
  left: -70px;
  background: radial-gradient(circle at 32% 30%, rgba(255, 255, 255, 0.9), rgba(226, 224, 218, 0.35) 68%, transparent 100%);
  animation: tz-drift-1 18s ease-in-out infinite alternate;
}

.tz-orb-b {
  width: 300px;
  height: 300px;
  top: 42vh;
  right: -110px;
  background: radial-gradient(circle at 34% 28%, rgba(255, 255, 255, 0.88), rgba(235, 222, 198, 0.32) 66%, transparent 100%);
  animation: tz-drift-2 22s ease-in-out infinite alternate;
}

.tz-orb-c {
  width: 170px;
  height: 170px;
  bottom: 8vh;
  left: 8vw;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.85), rgba(214, 213, 206, 0.32) 68%, transparent 100%);
  animation: tz-drift-3 20s ease-in-out infinite alternate;
}

.tz-ring {
  position: absolute;
  opacity: 0.9;
  will-change: transform;
}

.tz-ring-1 {
  width: 260px;
  height: 260px;
  top: 6vh;
  right: 3vw;
  animation: tz-spin-slow 46s linear infinite;
}

.tz-ring-2 {
  width: 210px;
  height: 210px;
  bottom: 12vh;
  left: 2vw;
  animation: tz-spin-reverse 54s linear infinite;
}

.tz-beam {
  position: absolute;
  height: 1px;
  width: 320px;
  background: linear-gradient(90deg, transparent, rgba(168, 131, 70, 0.32), rgba(255, 255, 255, 0.9), transparent);
  opacity: 0.7;
  will-change: transform;
}

.tz-beam-1 {
  top: 26vh;
  left: -340px;
  animation: tz-beam-glide 14s ease-in-out infinite;
}

.tz-beam-2 {
  top: 68vh;
  right: -340px;
  animation: tz-beam-glide-rev 18s ease-in-out infinite;
}

@keyframes tz-drift-1 {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(38px, 52px, 0) scale(1.06); }
}

@keyframes tz-drift-2 {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(-44px, -36px, 0) scale(1.08); }
}

@keyframes tz-drift-3 {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(30px, -42px, 0) scale(1.05); }
}

@keyframes tz-spin-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes tz-spin-reverse {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

@keyframes tz-beam-glide {
  0% { transform: translateX(0); opacity: 0; }
  15% { opacity: 0.75; }
  85% { opacity: 0.75; }
  100% { transform: translateX(calc(100vw + 680px)); opacity: 0; }
}

@keyframes tz-beam-glide-rev {
  0% { transform: translateX(0); opacity: 0; }
  15% { opacity: 0.65; }
  85% { opacity: 0.65; }
  100% { transform: translateX(calc(-100vw - 680px)); opacity: 0; }
}

@media (max-width: 768px) {
  .tz-ring,
  .tz-beam {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tz-float-orb,
  .tz-ring,
  .tz-beam {
    animation: none !important;
  }
}
</style>
