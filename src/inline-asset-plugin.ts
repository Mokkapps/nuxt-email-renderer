import { readFile } from 'node:fs/promises'
import { posix, extname, isAbsolute } from 'node:path'

const INLINE_IMAGE_MIME_TYPES: Record<string, string> = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

const INLINE_TEXT_EXTENSIONS = new Set(['.css'])

interface ResolveContext {
  resolve: (source: string, importer?: string, options?: { skipSelf?: boolean }) => Promise<{ id: string } | null>
}

/** Normalize a path to forward slashes (no-op on POSIX, converts backslashes on Windows). */
function toForwardSlashes(p: string): string {
  return p.replace(/\\/g, '/')
}

/** Resolve a relative or absolute `?inline` import; aliases are left to the other resolvers. */
function resolveInlinePath(source: string, importer?: string) {
  const cleanSource = source.slice(0, -'?inline'.length)

  if (source.startsWith('.') && importer) {
    const dir = posix.dirname(toForwardSlashes(importer))
    return `${posix.join(dir, cleanSource)}?inline`
  }

  if (isAbsolute(cleanSource) || posix.isAbsolute(cleanSource)) {
    return source
  }

  return null
}

/**
 * Adds `?inline` support to Nitro's Rollup build so server-side templates can import local
 * images as data URLs and CSS files as raw strings.
 *
 * Plain `.css` imports are loaded as raw strings too. Otherwise Nitro 2's raw plugin would
 * load them and mark the whole chunk `ROLLUP_NO_REPLACE`, which stops Nitro from rewriting
 * `import.meta` and build-time constants in every module bundled with the email templates.
 * Other imports without `?inline` continue through the default Nitro/Rollup pipeline.
 */
export function nitroInlineAssetPlugin() {
  return {
    name: 'nitro-inline-assets',
    // Rollup and Vite call this with a plugin context; direct calls may have none.
    async resolveId(this: unknown, source: string, importer?: string) {
      const plainCss = INLINE_TEXT_EXTENSIONS.has(extname(source).toLowerCase())
      if (!plainCss && !source.endsWith('?inline')) {
        return null
      }

      const inlineSource = plainCss ? `${source}?inline` : source
      const resolved = resolveInlinePath(inlineSource, importer)
      const context = this as Partial<ResolveContext> | undefined
      if (resolved || !plainCss || !context?.resolve) {
        return resolved
      }

      // Aliased CSS (`~/assets/email.css`): let the aliases resolve its `?inline` form.
      return (await context.resolve(inlineSource, importer, { skipSelf: true }))?.id ?? null
    },
    async load(id: string) {
      if (!id.endsWith('?inline')) {
        return null
      }

      const filePath = id.slice(0, -'?inline'.length)
      const ext = extname(filePath).toLowerCase()

      if (INLINE_TEXT_EXTENSIONS.has(ext)) {
        const content = await readFile(filePath, 'utf-8')
        return `export default ${JSON.stringify(content)};`
      }

      const mimeType = INLINE_IMAGE_MIME_TYPES[ext]
      if (!mimeType) {
        return null
      }

      const bytes = await readFile(filePath)
      const dataUrl = `data:${mimeType};base64,${bytes.toString('base64')}`

      return `export default ${JSON.stringify(dataUrl)};`
    },
  }
}

/** Hide handled assets from Vite's CSS transforms after loading them as JavaScript. */
export function viteInlineAssetPlugin() {
  const plugin = nitroInlineAssetPlugin()
  const prefix = '\0nuxt-email-inline:'
  return {
    name: 'nuxt-email:inline-assets',
    enforce: 'pre' as const,
    async resolveId(this: ResolveContext, source: string, importer?: string) {
      const resolved = await plugin.resolveId.call(this, source, importer)
      if (!resolved?.endsWith('?inline')) return null
      const path = resolved.slice(0, -'?inline'.length)
      const extension = extname(path).toLowerCase()
      if (!INLINE_TEXT_EXTENSIONS.has(extension) && !INLINE_IMAGE_MIME_TYPES[extension]) return null
      return `${prefix}${path}.mjs`
    },
    load(id: string) {
      if (!id.startsWith(prefix)) return null
      return plugin.load(`${id.slice(prefix.length, -'.mjs'.length)}?inline`)
    },
  }
}
