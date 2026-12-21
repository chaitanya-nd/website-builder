const P: Record<string, string> = {
  post: 'M4 5h16M4 10h16M4 15h10M4 20h7', page: 'M7 3h7l5 5v13H7zM14 3v5h5', media: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9.5h.01',
  draft: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', comment: 'M4 5h16v11H9l-5 4z', users: 'M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0',
  plus: 'M12 5v14M5 12h14', upload: 'M12 16V4m0 0-4 4m4-4 4 4M4 20h16', ai: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.5 4 8l-1 3 2 1v2l-2 1 1 3 2-.5L7.5 19l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', chart: 'M4 19V9m6 10V5m6 14v-7m6 7H2',
}
export const Icon = ({ n }: { n: keyof typeof P | string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={P[n] || P.page} /></svg>
