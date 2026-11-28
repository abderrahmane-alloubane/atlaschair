<script setup lang="ts">
import { computed } from "vue";

type Variant = "copper" | "green" | "ghost" | "light";

const props = withDefaults(
  defineProps<{
    variant?: Variant;
    href?: string;
    type?: "button" | "submit";
    external?: boolean;
  }>(),
  { variant: "copper", type: "button", external: false },
);

const variants: Record<Variant, string> = {
  copper: "bg-copper text-white hover:bg-[#9a4407]",
  green: "bg-green text-white hover:bg-[#0f4023]",
  ghost: "border border-line bg-transparent text-ink hover:border-copper hover:text-copper",
  light: "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm",
};

const classes = computed(() => [
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-[15px] font-semibold leading-6 transition-colors duration-200",
  variants[props.variant],
]);
</script>

<template>
  <a
    v-if="href"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="classes"
  >
    <slot />
  </a>
  <button v-else :type="type" :class="classes">
    <slot />
  </button>
</template>
