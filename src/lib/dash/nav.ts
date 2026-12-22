import type { Cap } from '@/access/caps'

export type NavItem = { label: string; href: string; icon: string; cap?: Cap; admin?: boolean; exact?: boolean; children?: { label: string; href: string; external?: boolean }[] }
export type NavSection = { title: string; items: NavItem[] }

const C = (s: string) => `/admin/collections/${s}`
const G = (s: string) => `/admin/globals/${s}`

/** Our own dashboard menu. Icons are 24x24 stroke paths. */
export const NAV: NavSection[] = [
  { title: '', items: [{ label: 'Overview', href: '/admin', icon: 'M3 12 12 4l9 8M5 10v10h5v-6h4v6h5V10', exact: true }] },
  { title: 'Content', items: [
    { label: 'Posts', href: C('posts'), icon: 'M4 5h16M4 10h16M4 15h10M4 20h7', children: [{ label: 'All posts', href: C('posts') }, { label: 'Add new', href: `${C('posts')}/create` }, { label: 'Categories', href: C('categories') }, { label: 'Tags', href: C('tags') }] },
    { label: 'Pages', href: C('pages'), icon: 'M7 3h7l5 5v13H7zM14 3v5h5', children: [{ label: 'All pages', href: C('pages') }, { label: 'Add new', href: `${C('pages')}/create` }] },
    { label: 'Media', href: C('media'), icon: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9.5h.01', cap: 'upload_files' },
    { label: 'Resources', href: C('guides'), icon: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5', children: [{ label: 'Help guides', href: C('guides') }, { label: 'Case studies', href: C('cases') }, { label: 'Product updates', href: C('updates') }, { label: 'Customer reviews', href: C('reviews') }, { label: 'Resource categories', href: C('section-categories') }] },
    { label: 'Comments', href: C('comments'), icon: 'M4 5h16v11H9l-5 4z', cap: 'moderate_comments' },
    { label: 'Forms & leads', href: C('forms'), icon: 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h4', cap: 'manage_forms', children: [{ label: 'Forms', href: C('forms') }, { label: 'Leads', href: C('form-submissions') }] },
  ] },
  { title: 'Grow', items: [
    { label: 'SEO', href: '/admin/seo-audit', icon: 'M4 19V9m6 10V5m6 14v-7m6 7H2', cap: 'manage_seo_tools', children: [
      { label: 'SEO audit', href: '/admin/seo-audit' }, { label: 'Traffic & rankings', href: '/admin/analytics' }, { label: 'Bulk SEO editor', href: '/admin/seo-bulk' }, { label: 'Link health', href: '/admin/link-report' },
      { label: 'Automatic links', href: C('auto-links') }, { label: 'Redirects', href: C('redirects') }, { label: 'Broken URLs (404)', href: C('not-found-log') }, { label: 'Sitemap', href: '/admin/sitemap-settings' },
      { label: 'sitemap.xml', href: '/sitemap_index.xml', external: true }, { label: 'robots.txt', href: '/robots.txt', external: true } ] },
  ] },
  { title: 'Manage', items: [
    { label: 'Appearance', href: G('navigation'), icon: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 0 0 3-3 9 9 0 0 0-8-11z', cap: 'edit_theme_options', children: [{ label: 'Menus', href: G('navigation') }, { label: 'Site-wide content', href: G('global-content') }, { label: 'Widgets', href: '/admin/widgets' }] },
    { label: 'Build with AI', href: '/admin/site-builder', icon: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z', cap: 'edit_theme_options' },
    { label: 'Team', href: C('users'), icon: 'M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0', children: [{ label: 'All members', href: C('users') }, { label: 'Roles & permissions', href: '/admin/roles' }, { label: 'Two-factor login', href: '/admin/two-factor' }, { label: 'Invite & plan usage', href: '/admin/plan' }] },
    { label: 'Tools', href: '/admin/backups', icon: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z', admin: true, children: [{ label: 'Backups', href: '/admin/backups' }, { label: 'Import / export', href: '/admin/export-import' }, { label: 'System status', href: '/admin/site-health' }, { label: 'Activity log', href: C('activity-log') }, { label: 'Cache', href: '/admin/cache' }, { label: 'Privacy requests', href: '/admin/privacy' }] },
    { label: 'Settings', href: G('site-settings'), icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v2l-2 1 1 3 2-.5L7.5 19l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z', cap: 'manage_options', children: [
      { label: 'General & SEO', href: G('site-settings') }, { label: 'Features', href: G('plugin-settings') }, { label: 'URL structure', href: '/admin/permalinks' }, { label: 'AI assistant', href: G('ai-settings') } ] },
  ] },
]
