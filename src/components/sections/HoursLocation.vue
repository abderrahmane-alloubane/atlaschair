<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { siteConfig } from "../../data/siteConfig";
import SectionHeading from "../ui/SectionHeading.vue";

const { t } = useI18n();

const dayKeys: Record<string, string> = {
  "Today · Thursday": "location.today",
  Friday: "location.friday",
  Saturday: "location.saturday",
  Sunday: "location.sunday",
  Closed: "location.closed",
};

const label = (value: string) => (dayKeys[value] ? t(dayKeys[value]) : value);
</script>

<template>
  <section id="visit" data-section="hours-location" class="bg-cream py-24">
    <div class="container-site">
      <SectionHeading :eyebrow="t('location.eyebrow')" :title="t('location.title')" />

      <div class="mt-12 flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
        <div class="w-full max-w-[520px]">
          <ul class="overflow-hidden rounded-lg">
            <li
              v-for="entry in siteConfig.hours"
              :key="entry.day"
              :class="[
                'flex items-center justify-between gap-4 rounded-lg px-4 py-3',
                entry.today ? 'bg-copper' : 'bg-transparent',
              ]"
            >
              <span
                :class="[
                  'text-[15px] leading-6',
                  entry.today ? 'font-bold text-white' : 'font-medium text-ink',
                ]"
              >
                {{ label(entry.day) }}
              </span>
              <span
                :class="[
                  'text-[15px] leading-6',
                  entry.today ? 'font-semibold text-white' : 'font-normal text-muted',
                ]"
              >
                {{ label(entry.time) }}
              </span>
            </li>
          </ul>
          <p class="mt-6 text-[13px] text-taupe">{{ t("location.note") }}</p>
        </div>

        <div class="w-full max-w-[624px]">
          <div class="relative h-[300px] overflow-hidden rounded-2xl bg-map">
            <div class="absolute bottom-0 left-[41%] top-0 w-4 bg-white" aria-hidden="true" />
            <div class="absolute left-0 right-0 top-[42%] h-[18px] bg-white" aria-hidden="true" />
            <div class="map-block absolute left-6 top-[7%] h-7 w-[180px]" aria-hidden="true" />
            <div class="map-block absolute bottom-[8%] left-[23%] h-[26px] w-[180px]" aria-hidden="true" />
            <div class="map-block absolute right-[8%] top-[22%] h-[30px] w-[220px]" aria-hidden="true" />
            <div class="absolute left-[69%] top-[34%] size-4 rounded-full bg-copper" aria-hidden="true" />
            <div
              class="absolute left-[73%] top-[34%] flex h-[34px] items-center rounded-lg bg-white px-3 text-[13px] font-bold text-ink shadow-sm"
            >
              {{ t("location.mapLabel") }}
            </div>
          </div>

          <div class="mt-4 flex items-center gap-3 rounded-2xl bg-paper px-6 py-4">
            <span class="size-2.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
            <div>
              <p class="text-[14px] font-medium leading-[22px] text-ink">{{ siteConfig.address }}</p>
              <a
                :href="siteConfig.phoneHref"
                class="text-[13px] font-semibold leading-5 text-copper hover:underline"
              >
                {{ siteConfig.phone }}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
