<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { siteConfig } from "../../data/siteConfig";
import WhatsAppIcon from "../ui/WhatsAppIcon.vue";

const { t } = useI18n();
</script>

<template>
  <a
    :href="siteConfig.whatsapp"
    target="_blank"
    rel="noopener noreferrer"
    data-placeholder="sticky-whatsapp"
    class="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-xl bg-green px-4 py-3 text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(20,83,45,0.35)] md:hidden"
  >
    <WhatsAppIcon />
    {{ t("hero.primary") }}
  </a>
</template>
