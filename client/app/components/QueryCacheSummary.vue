<script setup lang="ts">
import { computed } from 'vue'
import type { Query } from '@tanstack/vue-query'
import { getQueryBackgroundColor, getQueryStatusLabel } from '../utils/utils'
import type { QueryStatus } from '../utils/utils'

const props = defineProps<{
  queries: Query[]
  selectedStatus: QueryStatus | null
}>()

const emit = defineEmits<{
  'update:selectedStatus': [status: QueryStatus | null]
}>()

const statusOrder: Array<{ key: QueryStatus, label: string }> = [
  { key: 'fetching', label: 'Fetching' },
  { key: 'stale', label: 'Stale' },
  { key: 'fresh', label: 'Fresh' },
  { key: 'inactive', label: 'Inactive' },
  { key: 'paused', label: 'Paused' },
]

const fallbackColors: Record<QueryStatus, string> = {
  fetching: 'blue',
  inactive: 'gray',
  paused: 'purple',
  stale: 'orange',
  fresh: 'green',
}

const statusCounts = computed<Record<QueryStatus, number>>(() => {
  return props.queries.reduce((acc, query) => {
    const status = getQueryStatusLabel(query)
    acc[status] += 1
    return acc
  }, {
    fetching: 0,
    inactive: 0,
    paused: 0,
    stale: 0,
    fresh: 0,
  })
})

function getStatusColor(status: QueryStatus) {
  const matchingQuery = props.queries.find(query => getQueryStatusLabel(query) === status)
  return matchingQuery ? getQueryBackgroundColor(matchingQuery) : fallbackColors[status]
}
</script>

<template>
  <div
    class="flex flex-wrap gap-2 p-2"
    :style="{ 'border-bottom': '1px solid var(--nq-border-strong)' }"
  >
    <button
      v-for="status in statusOrder"
      :key="status.key"
      type="button"
      class="query-status-pill inline-flex items-center gap-2 rounded px-2 py-2 text-xs"
      :aria-pressed="selectedStatus === status.key"
      @click="emit('update:selectedStatus', selectedStatus === status.key ? null : status.key)"
    >
      <span
        :style="{
          'width': '0.75em',
          'height': '0.75em',
          'border-radius': '2px',
          'background-color': getStatusColor(status.key),
        }"
      />
      <span class="op75">{{ status.label }}</span>
      <span
        class="font-mono"
        :style="{ color: 'var(--nq-text-muted)' }"
      >{{ statusCounts[status.key] }}</span>
    </button>
  </div>
</template>

<style scoped>
.query-status-pill {
  appearance: none;
  border: 1px solid transparent;
  background: var(--nq-surface-muted);
  color: inherit;
  cursor: pointer;
}

.query-status-pill:hover,
.query-status-pill[aria-pressed="true"] {
  background: var(--nq-surface-hover);
}

.query-status-pill[aria-pressed="true"] {
  border-color: var(--nq-accent);
}

.query-status-pill:focus-visible {
  outline: 2px solid var(--nq-accent);
  outline-offset: 2px;
}
</style>
