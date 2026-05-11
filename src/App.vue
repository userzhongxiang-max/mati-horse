<template>
  <main class="app-shell">
    <div class="aurora-layer" aria-hidden="true"></div>
    <div class="grid-layer" aria-hidden="true"></div>
    <div class="horse-motif-layer" aria-hidden="true"></div>

    <RouterView v-slot="{ Component }">
      <Transition name="page-fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>
