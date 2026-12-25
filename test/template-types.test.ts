import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { generateTemplateTypes } from '../src/templates'

const typesDir = join('/project', '.nuxt', 'types')

describe('generateTemplateTypes', () => {
  it('declares every template relative to the types directory', () => {
    const template = (name: string, filePath: string) => ({ name, filename: `${name}.vue`, displayName: name, filePath })
    expect(generateTemplateTypes([
      template('Welcome', join('/project', 'app', 'emails', 'Welcome.vue')),
      template('reset-password', join('/layers', 'base', 'emails', 'reset-password.vue')),
    ], typesDir)).toBe(`/// <reference path="./builder-env.d.ts" />
declare module '#email-template-types' {
  export interface EmailTemplates {
    "Welcome": typeof import("../../app/emails/Welcome.vue")['default']
    "reset-password": typeof import("../../../layers/base/emails/reset-password.vue")['default']
  }
}`)
  })

  it('declares an empty interface without templates', () => {
    expect(generateTemplateTypes([], typesDir)).toBe(`declare module '#email-template-types' {
  export interface EmailTemplates {
  }
}`)
  })
})
