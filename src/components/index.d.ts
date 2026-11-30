export interface LogoProps { variant?: 'primary'|'lockup'|'compact'|'symbol'; tone?: 'auto'|'inverse'|'onLight'|'onDark'; accent?: boolean; scale?: number; label?: string; className?: string; style?: Record<string, string|number>; }
export interface ButtonProps { variant?: 'primary'|'secondary'|'ghost'|'accent'|'inverse'; size?: 'sm'|'md'|'lg'; arrow?: boolean; href?: string; disabled?: boolean; block?: boolean; type?: 'button'|'submit'|'reset'; onClick?: (e: unknown) => void; ariaLabel?: string; children?: unknown; }
export interface BadgeProps { tone?: 'neutral'|'outline'|'inverse'|'accent'|'success'|'warning'|'danger'; children?: unknown; }
export interface CardProps { tone?: 'default'|'sunken'|'inverse'; eyebrow?: string; title?: string; footer?: unknown; href?: string; as?: string; children?: unknown; }
export interface FieldProps { label: string; type?: string; multiline?: boolean; rows?: number; value?: string; defaultValue?: string; onChange?: (e: unknown) => void; placeholder?: string; hint?: string; error?: string; required?: boolean; disabled?: boolean; dir?: 'ltr'|'rtl'; lang?: string; id?: string; name?: string; }
export interface TabItem { id: string; label: string; content: unknown; }
export interface TabsProps { items: TabItem[]; value?: string; defaultValue?: string; onChange?: (id: string) => void; label?: string; }
export interface DataTableColumn { key: string; header: string; align?: 'start'|'end'; render?: (row: any) => unknown; }
export interface DataTableProps { columns: DataTableColumn[]; rows: Array<Record<string, any>>; caption?: string; }
export interface NoticeProps { tone?: 'info'|'success'|'warning'|'danger'; title?: string; onDismiss?: () => void; children?: unknown; }
export interface RulerProps { height?: number; accent?: boolean; className?: string; }
export interface NavItem { label: string; href: string; current?: boolean; }
export interface LanguageItem { code: string; label: string; href?: string; current?: boolean; }
export interface HeaderProps { nav?: NavItem[]; languages?: LanguageItem[]; cta?: unknown; logo?: unknown; brandHref?: string; navLabel?: string; languagesLabel?: string; tone?: 'default'|'inverse'; }
export interface HeroProps { title: string; eyebrow?: string; lead?: string; actions?: unknown; tone?: 'default'|'inverse'; ruler?: boolean; }
export interface SectionProps { eyebrow?: string; title?: string; lead?: string; tone?: 'default'|'sunken'|'inverse'; id?: string; children?: unknown; }
export interface FooterColumn { title: string; links: Array<{ label: string; href: string }>; }
export interface FooterProps { columns?: FooterColumn[]; contact?: unknown; legal?: unknown; logo?: unknown; }
