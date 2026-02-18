<template>
  <n-layout style="height: 100vh">
    <!-- HEADER -->
    <n-layout-header
      bordered
      style="height: 64px; padding: 0 16px; display: flex; align-items: center; gap: 12px;"
    >
      <!-- Mobile menu button -->
      <n-button
        v-show="isMobile"
        quaternary
        circle
        @click="drawerOpen = true"
      >
        ☰
      </n-button>

      <strong>My App</strong>
    </n-layout-header>

    <!-- BODY -->
    <n-layout
      position="absolute"
      style="top: 64px;"
      :has-sider="!isMobile"
    >
      <!-- DESKTOP SIDEBAR -->
      <n-layout-sider
        v-show="!isMobile"
        bordered
        :collapsed="collapsed"
        :collapsed-width="64"
        :width="220"
        collapse-mode="width"
        show-trigger="arrow-circle"
        :native-scrollbar="false"
        content-style="padding: 16px"
        @update:collapsed="collapsed = $event"
      >
        <AppMenu 
          :collapsed="collapsed" 
          @select="drawerOpen = false" 
        />
      </n-layout-sider>


      <!-- CONTENT -->
      <n-layout
        content-style="padding: 16px"
        :native-scrollbar="false"
      >
        <slot />
      </n-layout>
    </n-layout>

    <!-- FOOTER -->
    <!-- <n-layout-footer
      bordered
      position="absolute"
      style="height: 64px; padding: 0 16px; display: flex; align-items: center;"
    >
      © 2026 My App
    </n-layout-footer> -->

    <!-- MOBILE DRAWER -->
    <n-drawer
      v-model:show="drawerOpen"
      placement="left"
      :width="220"
    >
      <n-drawer-content title="Menu" closable>
        <AppMenu :collapsed="false" @select="drawerOpen = false" />
      </n-drawer-content>
    </n-drawer>
  </n-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMediaQuery } from '@vueuse/core'

const drawerOpen = ref(false)
const isMobile = useMediaQuery('(max-width: 768px)')

const collapsed = ref(false)
</script>
