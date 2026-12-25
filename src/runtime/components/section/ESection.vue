<script lang="ts">
import { defineComponent, h, mergeProps } from 'vue'
import { splitTablePadding } from '../utils/table-padding'

export default defineComponent({
  name: 'ESection',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const { tableAttrs, cellAttrs } = splitTablePadding(attrs)

      return h(
        'table',
        mergeProps({
          align: 'center',
          width: '100%',
          border: '0',
          cellPadding: '0',
          cellSpacing: '0',
          role: 'presentation',
        }, tableAttrs),
        [h('tbody', [h('tr', [h('td', cellAttrs, slots.default?.())])])],
      )
    }
  },
})
</script>
