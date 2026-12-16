import type { Plugin } from 'vite'
import { createRequire } from 'node:module'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createHash } from 'node:crypto'

/** Compile email SFCs as TypeScript so Vite's application Vue plugin never compiles them again. */
export function emailCompiler(rootDir: string, isProduction: boolean): Plugin {
  const compiler: typeof import('vue/compiler-sfc') = createRequire(join(rootDir, 'package.json'))('vue/compiler-sfc')
  const suffix = '.email.ts'
  return {
    name: 'nuxt-email:compiler',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!source.endsWith('.vue')) return
      const resolved = await this.resolve(source, importer, { skipSelf: true })
      // Nitro can resolve the same import twice through its alias plugin.
      if (resolved?.id.endsWith('.vue')) return resolved.id + suffix
      return resolved
    },
    async load(id) {
      if (!id.endsWith('.vue' + suffix)) return
      const filename = id.slice(0, -suffix.length)
      this.addWatchFile(filename)
      const source = await readFile(filename, 'utf8')
      const compilerOptions = { whitespace: 'preserve' as const }
      const { descriptor, errors } = compiler.parse(source, { filename, templateParseOptions: compilerOptions })
      if (errors.length) throw errors[0]
      const scope = createHash('sha256').update(filename).digest('hex').slice(0, 8)
      const script = descriptor.script || descriptor.scriptSetup
        ? compiler.compileScript(descriptor, {
            id: scope,
            isProd: isProduction,
            inlineTemplate: true,
            genDefaultAs: '__email',
            templateOptions: { compilerOptions },
          })
        : undefined
      let code = script?.content ?? 'const __email = {}'
      if (descriptor.template && !descriptor.scriptSetup) {
        const template = compiler.compileTemplate({
          source: descriptor.template.content,
          filename,
          id: scope,
          isProd: isProduction,
          compilerOptions: { ...compilerOptions, bindingMetadata: script?.bindings },
        })
        if (template.errors.length) throw template.errors[0]
        code += `\n${template.code}\n__email.render = render`
      }
      return code + '\nexport default __email'
    },
  }
}
