<script lang="ts">
import { defineComponent, h, mergeProps } from 'vue'
import { splitTablePadding } from '../utils/table-padding'

const tableProps = {
  align: 'center',
  width: '100%',
  border: '0',
  cellPadding: '0',
  cellSpacing: '0',
  role: 'presentation',
}

const fullWidth = { style: { width: '100%' } }

export default defineComponent({
  name: 'ERow',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () => {
      const { tableAttrs, cellAttrs } = splitTablePadding(attrs)
      const columns = h('tbody', fullWidth, [h('tr', fullWidth, slots.default?.())])

      if (!cellAttrs.style) {
        return h('table', mergeProps(tableProps, tableAttrs), [columns])
      }

      // The row's own cells are the columns, so its padding needs a cell around them.
      return h('table', mergeProps(tableProps, tableAttrs), [
        h('tbody', [h('tr', [h('td', cellAttrs, [h('table', tableProps, [columns])])])]),
      ])
    }
  },
})
</script>
