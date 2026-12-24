<script setup lang="ts">
defineProps<{ kind: string }>();
</script>
<template>
  <svg viewBox="0 0 108 94" aria-hidden="true" fill="none">
    <defs>
      <linearGradient :id="'art-' + kind" x1="0" x2=".8" y1="0" y2="1">
        <stop stop-color="currentColor" stop-opacity=".36" />
        <stop offset="1" stop-color="currentColor" />
      </linearGradient>
    </defs>
    <g fill="currentColor">
      <ellipse cx="57" cy="83" rx="34" ry="5" opacity=".1" />
      <path
        d="M9 32h8m-4-4v8M88 14h10m-5-5v10"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        opacity=".48"
      />
      <circle cx="91" cy="62" r="3" opacity=".48" />
      <circle cx="24" cy="13" r="2.5" opacity=".48" />
    </g>
    <g
      :fill="'url(#art-' + kind + ')'"
      stroke-linejoin="round"
      stroke-linecap="round"
    >
      <g v-if="kind === 'pages'" stroke="currentColor" stroke-width="2">
        <path d="M20 62 53 44 87 62 54 80Z" opacity=".44" />
        <path d="M20 49 53 31 87 49 54 67Z" opacity=".72" />
        <path d="M20 36 53 18 87 36 54 54Z" />
        <path
          d="m39 36 14-8 14 8-14 8Z"
          fill="white"
          fill-opacity=".9"
          stroke="none"
        />
      </g>
      <g v-else-if="kind === 'grants'">
        <path
          d="M52 13q16 11 31 12v18q0 22-30 37Q23 66 23 43V25q15-1 29-12Z"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M53 18v56Q28 61 28 43V29q15-4 25-11"
          fill="white"
          opacity=".24"
        />
        <path
          d="m41 45 9 9 16-19"
          stroke="white"
          fill="none"
          stroke-width="5"
        />
      </g>
      <g v-else-if="kind === 'pending'" transform="rotate(10 54 45)">
        <rect
          x="31"
          y="19"
          width="49"
          height="60"
          rx="9"
          fill="currentColor"
          opacity=".25"
        />
        <rect
          x="25"
          y="16"
          width="49"
          height="60"
          rx="9"
          stroke="currentColor"
          stroke-width="2"
        />
        <rect x="38" y="11" width="24" height="10" rx="5" fill="currentColor" />
        <path
          d="M37 33h24m-24 11h15m-15 11h9"
          stroke="white"
          stroke-width="4"
        />
        <circle
          cx="71"
          cy="61"
          r="16"
          fill="currentColor"
          stroke="white"
          stroke-width="2"
        />
        <path d="m64 61 5 5 9-10" stroke="white" stroke-width="3" fill="none" />
      </g>
      <g v-else transform="rotate(-9 54 45)">
        <path d="M22 39 53 15 85 39v30H22Z" fill="currentColor" />
        <rect
          x="32"
          y="19"
          width="43"
          height="44"
          rx="5"
          fill="white"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M41 30h24m-24 8h16"
          stroke="currentColor"
          stroke-width="3"
          opacity=".65"
        />
        <path
          d="m22 38 31 20 32-20v30q0 6-6 6H28q-6 0-6-6Z"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="m24 71 24-17q5-4 10 0l25 17"
          fill="currentColor"
          opacity=".55"
        />
      </g>
    </g>
  </svg>
</template>
