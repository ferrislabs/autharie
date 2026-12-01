export const RESET_WARNING =
  'If your admin account already exists, its password is replaced and the current one stops working.'

export interface AdminUser {
  username: string
  password: string
}

export function parseAdminUser(value: unknown): AdminUser {
  const record = (typeof value === 'object' && value !== null ? value : {}) as Record<
    string,
    unknown
  >
  const username = record.username
  const password = record.password

  if (
    typeof username !== 'string' ||
    username === '' ||
    typeof password !== 'string' ||
    password === ''
  ) {
    throw new Error('The deployment returned an admin account we could not read. Try again.')
  }

  return { username, password }
}
