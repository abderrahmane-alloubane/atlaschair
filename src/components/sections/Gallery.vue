<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { gallery } from "../../data/gallery";
import { siteConfig } from "../../data/siteConfig";
import SectionHeading from "../ui/SectionHeading.vue";

const { t } = useI18n();
</script>

<template>
  <section id="gallery" data-section="gallery" class="bg-cream pb-24">
    <div class="container-site">
      <SectionHeading
        :eyebrow="t('gallery.eyebrow')"
        :title="t('gallery.title')"
        :intro="t('gallery.intro')"
      />

      <div class="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        <div
          v-for="image in gallery"
          :key="image.src"
          class="group aspect-[282/260] overflow-hidden rounded-2xl bg-line"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            loading="lazy"
            class="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </div>

        <a
          :href="siteConfig.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="flex aspect-[282/260] flex-col justify-center gap-1 rounded-2xl bg-copper px-6 text-white transition-colors hover:bg-[#9a4407]"
        >
          <p class="font-display text-[26px] font-bold leading-9">{{ t("gallery.instagramLine1") }}</p>
          <p class="font-display text-[26px] font-bold leading-9">{{ t("gallery.instagramLine2") }}</p>
          <p class="mt-6 text-[14px] font-semibold">{{ t("gallery.handle") }}</p>
        </a>
      </div>
    </div>
  </section>
</template>
