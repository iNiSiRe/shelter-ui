<script setup>
  import {computed, ref} from "vue";
  import Device from "@/components/Device.vue";
  import Toggle from "@/components/controls/Toggle.vue";
  import List from "@/components/properties/List.vue";
  import Item from "@/components/properties/Item.vue";
  import Section from "@/components/properties/Section.vue";
  import {registry as Registry} from "@/registry";
  import {ago} from "@/format";

  // A Matter plug shared from another app (the boiler's Tuya plug): on/off, and what the load draws.
  const props = defineProps({
    item: Object,
    device: Object
  });

  const p = computed(() => props.device.properties);
  const online = computed(() => p.value.available === true);
  const on = computed(() => online.value && p.value.on === true);

  const number = (value, digits) => value === null || value === undefined ? '—' : value.toFixed(digits).replace('.', ',');

  // On but drawing nothing: the boiler's own thermostat has the water hot and waits.
  const status = computed(() => {
    if (!online.value) {
      return "Немає зв'язку";
    }
    if (!on.value) {
      return 'Вимкнено';
    }
    if (p.value.drawing === true) {
      return `Гріє · ${Math.round(p.value.activePower)} Вт`;
    }
    return p.value.drawing === false ? 'Нагріто' : 'Увімкнено';
  });

  const busy = ref(false);
  const failed = ref(null);

  const toggle = async () => {
    busy.value = true;
    failed.value = null;
    try {
      const result = await Registry.call(props.device.id, on.value ? 'disable' : 'enable');
      if (result.code !== 0) {
        failed.value = result.data?.error ?? 'розетка не відповіла';
      }
    } catch (error) {
      failed.value = 'розетка не відповіла';
    } finally {
      busy.value = false;
    }
  };

  const reported = computed(() => p.value.updatedAt ? ago(p.value.updatedAt) : null);
  const model = computed(() => [p.value.vendor, p.value.product].filter(Boolean).join(' ') || 'Matter-розетка');
</script>

<template>
  <Device accent="amber" :active="on">
    <template #icon>
      <svg viewBox="0 0 24 24" fill="none" stroke="#ff9f0a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="2.75" width="13" height="16.5" rx="4"/><path d="M9 21.25h6"/><path d="M12 7.5c1.6 1.9 2.4 3.2 2.4 4.3a2.4 2.4 0 0 1-4.8 0c0-1.1.8-2.4 2.4-4.3Z" :stroke="on && p.drawing ? '#ff9f0a' : '#ffd08a'"/></svg>
    </template>

    <template #title>
      {{ item.name }}
    </template>

    <template #status>
      <span>{{ status }}</span>
    </template>

    <template #action>
      <Toggle :value="on" :disabled="!online || busy" @click="toggle"></Toggle>
    </template>

    <template #extended>
      <Section>
        <List>
          <Item label="Стан">
            <span class="pill" :class="on ? 'pill-accent' : 'pill-muted'">
              <span class="pill-dot"></span>{{ status }}
            </span>
          </Item>
          <Item label="Живлення">
            <Toggle :value="on" :disabled="!online || busy" @click="toggle"></Toggle>
          </Item>
        </List>
        <p v-if="failed" class="plug-note !text-[#ff6961]">{{ failed }}</p>
      </Section>

      <Section v-if="p.metering">
        <List>
          <Item label="Потужність">{{ number(p.activePower, 0) }} Вт</Item>
          <Item label="Сьогодні">{{ number(p.energyToday, 2) }} кВт·год</Item>
          <Item v-if="p.energyYesterday !== null" label="Учора">{{ number(p.energyYesterday, 2) }} кВт·год</Item>
          <Item label="Напруга">{{ number(p.voltage, 1) }} В</Item>
          <Item label="Струм">{{ number(p.current, 2) }} А</Item>
        </List>
        <p class="plug-note">
          Розетка надсилає показники, коли навантаження змінюється; кВт·год пульт рахує сам із потужності, від півночі.
        </p>
      </Section>

      <Section>
        <List>
          <Item label="Пристрій">{{ model }}</Item>
          <Item v-if="p.firmware" label="Прошивка">{{ p.firmware }}</Item>
          <Item v-if="reported" label="Останній звіт">{{ reported }}</Item>
        </List>
        <p class="plug-note">Підключена через Matter напряму, без хмари; у застосунку Tuya вона лишається як була.</p>
      </Section>
    </template>
  </Device>
</template>

<style scoped>
  .plug-note {
    @apply mt-2 px-1 text-[13px] leading-[1.4];
    color: var(--ink-3);
  }
</style>
