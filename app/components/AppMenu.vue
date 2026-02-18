<template>
  <n-menu
    :collapsed="collapsed"
    :collapsed-width="64"
    :collapsed-icon-size="20"
    :options="menuOptions"
    @update:value="handleSelect"
  />
</template>

<script setup lang="ts">
import { h } from 'vue'
import type { MenuOption } from 'naive-ui'
import {
  HomeOutline,
  PeopleOutline,
  SettingsOutline
} from '@vicons/ionicons5'

const props = defineProps<{
  collapsed: boolean
}>()

const emit = defineEmits(['select'])

function renderIcon(icon: any) {
  return () => h(icon)
}

const menuOptions: MenuOption[] = [
  {
    label: 'Dashboard',
    key: 'dashboard',
    icon: renderIcon(HomeOutline)
  },
  {
    label: 'Users',
    key: 'users',
    icon: renderIcon(PeopleOutline)
  },
  {
    label: 'Settings',
    key: 'settings',
    icon: renderIcon(SettingsOutline)
  }
]

function handleSelect(key: string) {
  emit('select', key)
}
</script>
