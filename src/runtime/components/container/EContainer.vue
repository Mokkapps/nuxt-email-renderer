<script lang="ts">
import type { TableHTMLAttributes } from 'vue'
import { defineComponent, h, mergeProps } from 'vue'
import { splitTablePadding } from '../utils/table-padding'

export default defineComponent<TableHTMLAttributes>({
  name: 'EContainer',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const { tableAttrs, cellAttrs } = splitTablePadding(attrs)

      return h(
        'table',
        mergeProps({
          align: 'center',
          width: '100%',
          role: 'presentation',
          cellspacing: '0',
          cellpadding: '0',
          border: '0',
          style: {
            'max-width': '37.5em',
          },
        }, tableAttrs),
        [h('tbody', [h('tr', { style: 'width: 100%' }, [h('td', cellAttrs, slots.default?.())])])],
      )
    }
  },
})
</script>
