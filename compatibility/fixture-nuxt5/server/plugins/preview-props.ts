import { useServerHooks } from 'nuxt/server'

// Replaces the Nuxt 4 plugin on Nuxt 5, which has no `defineNitroPlugin`.
// Type-checked by the compatibility test: the hook and its context must be typed.
export default () => {
  useServerHooks().hook('nuxt-email-renderer:devtools:resolveProps', (context) => {
    const templateName: string = context.templateName
    context.props = { ...context.props, templateName }
    // @ts-expect-error The hook context must not be `any`.
    context.doesNotExist = true
  })
}
