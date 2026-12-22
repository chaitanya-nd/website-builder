/** Which theme this site runs. The builder ships one theme, "starter"; a separate site repo can bring its own. */
export type ThemeId = 'starter'
export const themeId = (): ThemeId => 'starter'
