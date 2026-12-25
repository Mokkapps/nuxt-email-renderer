import { normalizeStyle } from 'vue'
import type { CSSProperties } from 'vue'

const PADDING_PROPERTY = /^(?:mso-?)?padding/i

/**
 * Splits the padding off the `style` in a component's fallthrough attributes.
 *
 * Browsers ignore padding on a `<table>` with `border-collapse: collapse`, which some
 * webmail clients force on every table. Padding on a `<td>` always works.
 */
export function splitTablePadding(attrs: Record<string, unknown>): {
  tableAttrs: Record<string, unknown>
  cellAttrs: { style?: CSSProperties }
} {
  // Wrapping the value in an array makes Vue parse string styles into an object too.
  const style = normalizeStyle([attrs.style]) as Record<string, string | number>
  const padding = Object.entries(style).filter(([property]) => PADDING_PROPERTY.test(property))

  if (padding.length === 0) {
    return { tableAttrs: attrs, cellAttrs: {} }
  }

  const { style: _, ...tableAttrs } = attrs
  const rest = Object.entries(style).filter(([property]) => !PADDING_PROPERTY.test(property))
  if (rest.length > 0) {
    tableAttrs.style = Object.fromEntries(rest)
  }

  return { tableAttrs, cellAttrs: { style: Object.fromEntries(padding) } }
}
