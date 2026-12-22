const MAP: Record<string, [string, string]> = { sleeping: ['mute', 'Asleep'], active: ['ok', 'Live'], provisioning: ['info', 'Setting up…'], suspended: ['warn', 'Suspended'], failed: ['err', 'Needs attention'], archived: ['mute', 'Archived'] }
export const Status = ({ s }: { s: string }) => { const [c, l] = MAP[s] || ['mute', s]; return <span className={'d-badge ' + c}>{l}</span> }
export const when = (d: string | Date | null) => (d ? new Date(d).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—')
