/** Which theme this site runs. Clients provisioned by the platform get "starter"; the original AI Vastra site keeps "aivastra". */
export type ThemeId = 'aivastra' | 'starter'
export const themeId = (): ThemeId => (process.env.TENANT_THEME === 'starter' ? 'starter' : 'aivastra')
