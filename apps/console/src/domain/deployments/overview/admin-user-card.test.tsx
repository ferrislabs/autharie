import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import type { IamView } from '@/domain/identity/iam/iam-view'
import type { AdminUser } from './admin-user'
import { AdminUserCard } from './admin-user-card'

const CONSOLE = 'https://acme.example.com/admin'

function render(view: IamView<AdminUser>) {
  return renderToStaticMarkup(<AdminUserCard consoleUrl={CONSOLE} view={view} onIssue={() => {}} />)
}

describe('the admin account card', () => {
  it('offers to create the account when idle', () => {
    const html = render({ phase: 'idle' })
    expect(html).toContain('Your admin account')
    expect(html).toContain('Create my admin account')
  })

  it('says it is asking while pending', () => {
    expect(render({ phase: 'loading', slow: false })).toContain('Asking the deployment')
  })

  it('shows the error and a retry', () => {
    const html = render({ phase: 'failed', message: 'nope' })
    expect(html).toContain('nope')
    expect(html).toContain('Try again')
  })

  it('shows the username, masks the password and links the console', () => {
    const html = render({
      phase: 'ready',
      result: { username: 'alice@acme.test', password: 'Temp0rarySecret' },
    })
    expect(html).toContain('alice@acme.test')
    expect(html).not.toContain('Temp0rarySecret')
    expect(html).toContain('Shown once. You choose a new password at your first sign-in.')
    expect(html).toContain(`href="${CONSOLE}"`)
  })
})
