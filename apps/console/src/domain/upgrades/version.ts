import type { Schemas } from '@/api/api.client'

export type VersionChange = 'patch' | 'minor' | 'major'

type Parts = { core: [number, number, number]; pre: string[] }

/**
 * Build metadata is dropped. The prerelease tag is kept: without it rc1 and
 * rc2 read as the same version and the screen offers no upgrade between them.
 */
function parse(version: string): Parts | null {
  const withoutBuild = version.trim().split('+')[0]
  const dash = withoutBuild.indexOf('-')
  const core = dash === -1 ? withoutBuild : withoutBuild.slice(0, dash)
  const pre = dash === -1 ? [] : withoutBuild.slice(dash + 1).split('.')
  if (pre.some((identifier) => identifier === '')) return null

  const parts = core.split('.')
  if (parts.length !== 3) return null

  const numbers = parts.map((part) => (/^\d+$/.test(part) ? Number(part) : Number.NaN))
  if (numbers.some(Number.isNaN)) return null

  return { core: numbers as Parts['core'], pre }
}

/**
 * Whether this reads as a version at all.
 *
 * The platform refuses anything that is not exact, `latest` included, because
 * a deployment records the version it runs. Saying so in the form is kinder
 * than letting the API say it after the submit.
 */
export function isVersion(value: string): boolean {
  return parse(value) !== null
}

function compareIdentifiers(a: string, b: string): number {
  const aNumeric = /^\d+$/.test(a)
  const bNumeric = /^\d+$/.test(b)
  if (aNumeric && bNumeric) return Number(a) - Number(b)
  if (aNumeric) return -1
  if (bNumeric) return 1
  return a < b ? -1 : a > b ? 1 : 0
}

/** Semver precedence, the order the control plane uses. */
export function compareVersions(a: string, b: string): number {
  const left = parse(a)
  const right = parse(b)
  if (!left || !right) return 0

  for (let i = 0; i < 3; i++) {
    if (left.core[i] !== right.core[i]) return left.core[i] - right.core[i]
  }

  if (left.pre.length === 0 || right.pre.length === 0) {
    return right.pre.length - left.pre.length
  }

  for (let i = 0; i < Math.min(left.pre.length, right.pre.length); i++) {
    const order = compareIdentifiers(left.pre[i], right.pre[i])
    if (order !== 0) return order
  }
  return left.pre.length - right.pre.length
}

/**
 * What moving from one version to the other means. Null when the target is
 * not ahead, which is not an upgrade and has nothing to classify.
 */
export function changeBetween(from: string, to: string): VersionChange | null {
  const current = parse(from)
  const target = parse(to)
  if (!current || !target) return null
  if (compareVersions(from, to) >= 0) return null

  if (target.core[0] !== current.core[0]) return 'major'
  if (target.core[1] !== current.core[1]) return 'minor'
  return 'patch'
}

function ahead(
  current: string,
  releases: Schemas.ReleaseAvailability[],
): Schemas.ReleaseAvailability[] {
  return releases
    .filter((release) => release.status === 'available')
    .filter((release) => compareVersions(current, release.id.version) < 0)
    .sort((a, b) => compareVersions(b.id.version, a.id.version))
}

/**
 * The version to offer. Deprecated releases are left out: they can still be
 * passed through on the way somewhere else, but nothing should be moved onto
 * one on purpose.
 */
export function nextUpgrade(
  current: string,
  releases: Schemas.ReleaseAvailability[],
): Schemas.ReleaseAvailability | null {
  return ahead(current, releases).find((release) => release.eligible) ?? null
}

/**
 * A newer version that exists but is not being offered to this deployment.
 *
 * Worth a sentence rather than a blank: a customer who has read the release
 * notes elsewhere will otherwise conclude the screen is broken.
 */
export function heldBack(
  current: string,
  releases: Schemas.ReleaseAvailability[],
): Schemas.ReleaseAvailability | null {
  const offered = nextUpgrade(current, releases)
  const newest = ahead(current, releases).find((release) => !release.eligible)

  if (!newest) return null
  // Something better is already on offer, so a version held back beyond it is
  // not what the customer is missing out on today.
  if (offered && compareVersions(offered.id.version, newest.id.version) >= 0) return null

  return newest
}

export function whyHeldBack(reason: Schemas.IneligibilityReason | null | undefined): string {
  if (!reason) return 'This version is not being offered to this deployment yet.'

  switch (reason.kind) {
    case 'outside_rollout':
      return 'This version is still being rolled out. It will be offered here when it reaches you.'
    case 'operator_too_old':
      return `The cluster this runs on needs to be updated first. It is on ${
        reason.dataplane ?? 'an older version'
      } and this release needs ${reason.minimum}.`
    case 'not_installable':
      return 'This version is not available to install.'
  }
}
