import type WelcomeEmail from '~/emails/Welcome.vue'

// Never called. The compatibility test type checks it: template names and props are typed.
export async function typedEmails(name: string, props: Record<string, unknown>) {
  const { html } = await renderEmailComponent('Welcome', { templateName: 'Welcome' })
  const text: string = html

  await renderEmailComponent('Welcome.vue', { templateName: text })
  // @ts-expect-error `templateName` must be a string.
  await renderEmailComponent('Welcome', { templateName: 42 })
  // @ts-expect-error `templateName` must be a string.
  await renderEmailComponent('Welcome.vue', { templateName: 42 })
  // @ts-expect-error `Welcome` has no such prop.
  await renderEmailComponent('Welcome', { doesNotExist: true })

  // Names that are only known at runtime accept any props.
  await renderEmailComponent(name, props)
  await renderEmailComponent('AddedLater', { anything: true })

  // An explicit component type still works.
  await renderEmailComponent<typeof WelcomeEmail>(name, { templateName: 'Welcome' })
  // @ts-expect-error `templateName` must be a string.
  await renderEmailComponent<typeof WelcomeEmail>(name, { templateName: 42 })
}
