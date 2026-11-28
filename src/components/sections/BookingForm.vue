<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import { services } from "../../data/services";
import { siteConfig } from "../../data/siteConfig";
import Field from "../ui/Field.vue";
import WhatsAppIcon from "../ui/WhatsAppIcon.vue";

const { t } = useI18n();

const name = ref("");
const service = ref("");
const date = ref("");
const time = ref("");
const note = ref("");

const serviceOptions = computed(() =>
  services.map((item) => ({ value: item.name, label: `${item.name} — ${item.price}` })),
);

function submit() {
  const lines = [
    "Hi Atlas Barber, I'd like to book an appointment.",
    name.value && `Name: ${name.value}`,
    service.value && `Service: ${service.value}`,
    date.value && `Date: ${date.value}`,
    time.value && `Time: ${time.value}`,
    note.value && `Note: ${note.value}`,
  ].filter(Boolean);

  window.open(`${siteConfig.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
}
</script>

<template>
  <section id="booking" data-section="booking-form" class="bg-sand py-24">
    <div class="container-site grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_712px]">
      <div class="max-w-[460px] pt-6">
        <p class="eyebrow mb-4">{{ t("booking.eyebrow") }}</p>
        <h2 class="font-display text-[clamp(40px,4.6vw,52px)] font-bold leading-[1.12] tracking-[-0.02em]">
          {{ t("booking.titleLine1") }}<br />
          {{ t("booking.titleLine2") }}
        </h2>
        <p class="mt-8 text-[16px] leading-7 text-muted">{{ t("booking.copy") }}</p>

        <ul class="mt-8 space-y-4">
          <li class="flex items-start gap-3 text-[14px] font-medium text-ink">
            <span class="mt-2 size-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
            {{ t("booking.check1") }}
          </li>
          <li class="flex items-start gap-3 text-[14px] font-medium text-ink">
            <span class="mt-2 size-1.5 shrink-0 rounded-full bg-copper" aria-hidden="true" />
            {{ t("booking.check2") }}
          </li>
        </ul>
      </div>

      <form
        class="rounded-2xl bg-paper p-6 sm:p-8"
        @submit.prevent="submit"
      >
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field id="booking-name" v-model="name" :label="t('form.name')" :placeholder="t('form.namePlaceholder')" required />
          <Field
            id="booking-service"
            v-model="service"
            :label="t('form.service')"
            :placeholder="t('form.servicePlaceholder')"
            :options="serviceOptions"
            required
          />
          <Field id="booking-date" v-model="date" :label="t('form.date')" :placeholder="t('form.datePlaceholder')" required />
          <Field id="booking-time" v-model="time" :label="t('form.time')" :placeholder="t('form.timePlaceholder')" required />
        </div>

        <div class="mt-6">
          <Field
            id="booking-note"
            v-model="note"
            :label="t('form.note')"
            :placeholder="t('form.notePlaceholder')"
            multiline
            :rows="4"
          />
        </div>

        <button
          type="submit"
          class="mt-10 flex h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-green text-[15px] font-semibold text-white transition-colors hover:bg-[#0f4023]"
        >
          <WhatsAppIcon />
          {{ t("form.submit") }}
        </button>

        <p class="mt-4 text-[12px] text-taupe">{{ t("form.noteFine") }}</p>
      </form>
    </div>
  </section>
</template>
