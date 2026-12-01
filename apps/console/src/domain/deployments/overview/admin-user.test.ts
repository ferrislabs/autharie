import { describe, expect, it } from 'vitest'
import { parseAdminUser } from './admin-user'

describe('parseAdminUser', () => {
  it('reads the username and the password', () => {
    expect(parseAdminUser({ username: 'alice@acme.test', password: 'Temp1234' })).toEqual({
      username: 'alice@acme.test',
      password: 'Temp1234',
    })
  })

  it('refuses an answer without a username or a password', () => {
    for (const value of [
      null,
      {},
      { username: 'a' },
      { password: 'p' },
      { username: '', password: 'p' },
    ]) {
      expect(() => parseAdminUser(value)).toThrow('could not read')
    }
  })
})
