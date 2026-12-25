import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import type { Component } from 'vue'
import { render } from '../../server/utils/render'
import EContainer from '../container/EContainer.vue'
import ERow from '../row/ERow.vue'
import ESection from '../section/ESection.vue'
import { splitTablePadding } from './table-padding'

describe('splitTablePadding', () => {
  it('leaves attributes without padding untouched', () => {
    const attrs = { class: 'box', style: 'color: red' }
    expect(splitTablePadding(attrs)).toEqual({ tableAttrs: attrs, cellAttrs: {} })
    expect(splitTablePadding({})).toEqual({ tableAttrs: {}, cellAttrs: {} })
  })

  it.each([
    ['object', { color: 'red', paddingTop: '8px' }, { color: 'red' }, { paddingTop: '8px' }],
    ['string', 'color: red; padding: 8px 4px', { color: 'red' }, { padding: '8px 4px' }],
    ['array', [{ color: 'red' }, 'padding-left: 8px'], { color: 'red' }, { 'padding-left': '8px' }],
    ['Outlook padding', { 'color': 'red', 'mso-padding-alt': '8px' }, { color: 'red' }, { 'mso-padding-alt': '8px' }],
  ])('splits %s styles', (_, style, table, cell) => {
    expect(splitTablePadding({ id: 'box', style })).toEqual({
      tableAttrs: { id: 'box', style: table },
      cellAttrs: { style: cell },
    })
  })

  it('drops the table style when only padding was set', () => {
    expect(splitTablePadding({ style: { padding: '8px' } })).toEqual({
      tableAttrs: {},
      cellAttrs: { style: { padding: '8px' } },
    })
  })
})

describe.each<[string, Component]>([
  ['EContainer', EContainer],
  ['ERow', ERow],
  ['ESection', ESection],
])('<%s> padding', (_, component) => {
  // Content without its own table, so the first `<td>` is the padded cell.
  const renderWith = async (attrs: Record<string, unknown>) => {
    const { html } = await render(h(component, attrs, () => h('td', 'Content')))
    const [table] = html.match(/<table[^>]*>/)!
    const [cell] = html.match(/<td[^>]*>/)!
    return { html, table, cell }
  }

  it('sets padding on the cell and everything else on the table', async () => {
    const { table, cell } = await renderWith({
      'class': 'box',
      'data-testid': 'box',
      'style': { backgroundColor: 'red', padding: '20px' },
    })
    expect(table).toContain('class="box"')
    expect(table).toContain('data-testid="box"')
    expect(table).toContain('background-color:red;')
    expect(table).not.toContain('padding:20px')
    expect(cell).toBe('<td style="padding:20px;">')
  })

  it('handles string styles', async () => {
    const { table, cell } = await renderWith({ style: 'padding: 20px' })
    expect(table).not.toContain('padding:20px')
    expect(cell).toBe('<td style="padding:20px;">')
  })

  it('adds no cell style without padding', async () => {
    const { table, cell, html } = await renderWith({ style: { backgroundColor: 'red' } })
    expect(table).toContain('background-color:red;')
    expect(cell).toBe('<td>')
    expect(html.match(/<table/g)).toHaveLength(1)
  })
})

describe('<ERow> columns', () => {
  it('keeps the columns in one row inside the padded cell', async () => {
    const { html } = await render(h(ERow, { style: { padding: '20px' } }, () => [h('td', 'A'), h('td', 'B')]))
    expect(html).toMatch(/<td style="padding:20px;"><table[^>]*><tbody[^>]*><tr[^>]*><td>A<\/td><td>B<\/td><\/tr>/)
  })
})
