import type { Component } from 'vue'
import type { EmailTemplates } from '#email-template-types'
import type { ExtractComponentProps, RenderOptions, RenderResult } from '../server/utils/render'

/** Suggests the project's templates but accepts any string, for names only known at runtime. */
export type EmailTemplateName = keyof EmailTemplates | (string & {})

type WithoutExtension<TName> = TName extends `${infer TBase}.vue` ? TBase : TName

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Unknown templates accept any props.
type UntypedProps = Record<string, any>

/** Props of a template by name. Falls back to any props if the template or its props are unknown. */
export type EmailTemplateProps<TName> = WithoutExtension<TName> extends keyof EmailTemplates
  ? [ExtractComponentProps<EmailTemplates[WithoutExtension<TName>]>] extends [never]
      ? UntypedProps
      : ExtractComponentProps<EmailTemplates[WithoutExtension<TName>]>
  : UntypedProps

export interface RenderEmailComponent {
  /** Render an email template from the emails directory by name. */
  <TName extends EmailTemplateName>(
    name: TName,
    props?: EmailTemplateProps<TName>,
    options?: RenderOptions,
  ): Promise<RenderResult>
  /** Render an email template with the props of an explicitly passed component type. */
  <TComponent extends Component = never>(
    name: [TComponent] extends [never] ? never : string,
    props?: ExtractComponentProps<TComponent>,
    options?: RenderOptions,
  ): Promise<RenderResult>
}
