export namespace Schemas {
  // <Schemas>
  export type AcceptInvitationRequest = { token: string }
  export type MemberId = string
  export type UserId = string
  export type OrganisationId = string
  export type RoleId = string
  export type Role = {
    color?: (string | null) | undefined
    created_at: string
    id: RoleId
    name: string
    organisation_id?: (null | OrganisationId) | undefined
    permissions: number
  }
  export type Member = {
    email: string
    id: MemberId
    invited_by?: (null | UserId) | undefined
    joined_at: string
    name: string
    organisation_id: OrganisationId
    roles: Array<Role>
    user_id: UserId
  }
  export type AcceptInvitationResponse = { data: Member }
  export type AccessState = 'approved' | 'pending' | 'blocked'
  export type ActionFailureReason =
    | 'InvalidPayload'
    | 'UnsupportedAction'
    | 'PublishFailed'
    | 'Timeout'
    | { InternalError: string }
  export type AckActionsFailedItem = { action_id: string; reason: ActionFailureReason }
  export type AckActionsRequest = { failed: Array<AckActionsFailedItem>; published: Array<string> }
  export type AckActionsResponseData = { acknowledged: number }
  export type AckActionsResponse = { data: AckActionsResponseData }
  export type ActionType = string
  export type DataPlaneId = string
  export type DeploymentId = string
  export type ActionId = string
  export type ActionConstraints = Partial<{ not_after: string | null; priority: number | null }>
  export type ActionSource =
    | { User: { user_id: string } }
    | 'System'
    | { Api: { client_id: string } }
  export type ActionMetadata = {
    constraints: ActionConstraints
    created_at: string
    source: ActionSource
  }
  export type ActionPayload = { data: unknown }
  export type ActionStatus =
    | 'Pending'
    | { Leased: { until: string } }
    | { Pulled: { agent_id: string; at: string } }
    | { Published: { at: string } }
    | { Failed: { at: string; reason: ActionFailureReason } }
  export type TargetKind = 'Deployment' | 'DataPlane' | 'Database' | 'User' | { Custom: string }
  export type ActionTarget = { id: string; kind: TargetKind }
  export type ActionVersion = number
  export type Action = {
    action_type: ActionType
    dataplane_id: DataPlaneId
    deployment_id?: (null | DeploymentId) | undefined
    id: ActionId
    leased_until?: (string | null) | undefined
    metadata: ActionMetadata
    payload: ActionPayload
    status: ActionStatus
    target: ActionTarget
    version: ActionVersion
  }
  export type AgentAccessData = { approval_required: boolean }
  export type AgentAccessResponse = { data: AgentAccessData }
  export type AgentClientId = string
  export type ClientKind = 'delegated' | 'autonomous'
  export type ClientSource = 'dynamic' | 'metadata_document' | 'autharie' | 'seen'
  export type AgentClient = {
    access: AccessState
    client_id: AgentClientId
    created_at?: (string | null) | undefined
    enabled?: (boolean | null) | undefined
    kind: ClientKind
    last_seen_at?: (string | null) | undefined
    name?: (string | null) | undefined
    source: ClientSource
  }
  export type AgentClientReport = {
    client_id: string
    created_at?: (string | null) | undefined
    enabled: boolean
    kind: string
    name?: (string | null) | undefined
    source: string
  }
  export type AgentClientsResponse = {
    approval_required: boolean
    data: Array<AgentClient>
    truncated: boolean
  }
  export type AgentCredentialReport = { client_id: string; request_id: string; sealed: string }
  export type DeliveredCredential = {
    audience: string
    client_id: AgentClientId
    sealed: string
    token_url: string
  }
  export type PendingCredential = { status: string }
  export type AgentCredentialResponse = { data: DeliveredCredential } | { data: PendingCredential }
  export type DecisionVerdict = 'allow' | 'deny'
  export type AgentDecision = {
    agent: string
    decision: DecisionVerdict
    delegated: boolean
    deployment_id: string
    kind: string
    method: string
    policies: Array<string>
    reason?: (string | null) | undefined
    request_id: string
    resource?: (string | null) | undefined
    server: string
    subject_id: string
    subject_type: string
    time: string
    tool?: (string | null) | undefined
  }
  export type AgentDecisionsResponse = { data: Array<AgentDecision> }
  export type PolicyId = string
  export type PolicyPhase = 'Pending' | 'Applied' | 'Invalid' | 'Failed'
  export type AgentPolicy = {
    cedar: string
    created_at: string
    description?: (string | null) | undefined
    enabled: boolean
    id: PolicyId
    message?: (string | null) | undefined
    name: string
    phase?: (null | PolicyPhase) | undefined
    rule?: (Record<string, unknown> | null) | undefined
    updated_at: string
  }
  export type AgentPoliciesResponse = { data: Array<AgentPolicy> }
  export type AgentPolicyReport = {
    id: string
    message?: (string | null) | undefined
    phase: string
  }
  export type AgentPolicyRequest = {
    cedar: string
    description?: (string | null) | undefined
    enabled: boolean
    name: string
    rule?: (Record<string, unknown> | null) | undefined
  }
  export type AgentPolicyResponse = { data: AgentPolicy }
  export type AgentServerDiscoveryAsked = { asked: boolean }
  export type AgentServerToolReport = {
    description?: (string | null) | undefined
    destructive?: boolean | undefined
    name: string
    read_only?: boolean | undefined
  }
  export type AgentServerReport = {
    discovered_at?: (string | null) | undefined
    discovery_requested_at?: (string | null) | undefined
    dropped?: number | undefined
    id: string
    message?: (string | null) | undefined
    phase: string
    protocol_version?: (string | null) | undefined
    tools?: Array<AgentServerToolReport> | undefined
  }
  export type DiscoveryPhase = 'Ready' | 'Unreachable' | 'Refused' | 'Invalid'
  export type DiscoveredTool = {
    description?: (string | null) | undefined
    destructive: boolean
    name: string
    read_only: boolean
  }
  export type Discovery = {
    discovered_at: string
    dropped: number
    message?: (string | null) | undefined
    phase: DiscoveryPhase
    protocol_version?: (string | null) | undefined
    tools: Array<DiscoveredTool>
  }
  export type ServerId = string
  export type ServerSlug = string
  export type CustomerServerUrl = string
  export type CustomerServer = {
    created_at: string
    discovery?: (null | Discovery) | undefined
    enabled: boolean
    id: ServerId
    mcp_url?: (string | null) | undefined
    name: string
    slug: ServerSlug
    updated_at: string
    url: CustomerServerUrl
  }
  export type AgentServerResponse = { data: CustomerServer }
  export type AgentServersResponse = { data: Array<CustomerServer> }
  export type AgentsPhase = 'Applying' | 'Ready' | 'Failed'
  export type AgentStatus = {
    gateway_client_ready: boolean
    message?: (string | null) | undefined
    phase: AgentsPhase
    updated_at: string
  }
  export type AgentsView = {
    enabled: boolean
    mcp_url?: (string | null) | undefined
    organisation_mcp_enabled: boolean
    realm: string
    status?: (null | AgentStatus) | undefined
  }
  export type AgentsResponse = { data: AgentsView }
  export type AllowList = Array<string>
  export type ApiError =
    | 'TokenNotFound'
    | { BadRequest: { reason: string } }
    | { Unknown: { reason: string } }
    | { InternalServerError: { reason: string } }
    | { Forbidden: { reason: string } }
    | { Conflict: { reason: string } }
    | { FeatureNotEnabled: { reason: string } }
    | { NotFound: { reason: string } }
    | { Gone: { reason: string } }
    | { TooManyRequests: { reason: string } }
    | { Unprocessable: { reason: string } }
    | { BadGateway: { reason: string } }
    | { IdentityProviderUnavailable: { reason: string } }
    | { ServiceUnavailable: { reason: string } }
  export type KeyName = string
  export type ProviderName = string
  export type KeyVersion = number
  export type KeyRef = { name: KeyName; provider: ProviderName; version: KeyVersion }
  export type ArchiveProtection = { kind: 'store_managed' } | (KeyRef & { kind: 'envelope' })
  export type AuditAction = string
  export type AuditActor = { User: { user_id: string } } | 'System' | { Api: { client_id: string } }
  export type AuditChange = { after: unknown; before: unknown }
  export type AuditEntryId = string
  export type AuditTargetKind =
    | 'Organisation'
    | 'Deployment'
    | 'DataPlane'
    | 'Role'
    | 'Member'
    | 'Billing'
    | { Custom: string }
  export type AuditTarget = { id: string; kind: AuditTargetKind }
  export type AuditEntry = {
    action: AuditAction
    actor: AuditActor
    change?: (null | AuditChange) | undefined
    id: AuditEntryId
    organisation_id: OrganisationId
    recorded_at: string
    target: AuditTarget
  }
  export type AutoUpgradePolicy = 'manual' | 'patch' | 'patch_and_minor'
  export type DailyAvailability = {
    checks: number
    day: string
    down_seconds: number
    failed: number
    uptime?: (number | null) | undefined
  }
  export type AvailabilityHistory = {
    days: Array<DailyAvailability>
    probe_interval_seconds: number
    uptime?: (number | null) | undefined
  }
  export type AvailabilityResponse = { data: AvailabilityHistory }
  export type BackupId = string
  export type ObjectLocation = string
  export type BackupMethod = 'logical' | 'physical'
  export type PostgresMajor = number
  export type DeploymentKind = 'ferriskey' | 'keycloak'
  export type Version = string
  export type ReleaseId = { kind: DeploymentKind; version: Version }
  export type Backup = {
    deployment_id: DeploymentId
    finished_at: string
    id: BackupId
    location: ObjectLocation
    method: BackupMethod
    organisation_id: OrganisationId
    postgres_major: PostgresMajor
    protection: ArchiveProtection
    release: ReleaseId
    server_name?: (string | null) | undefined
    size_bytes: number
    started_at: string
  }
  export type Cadence =
    | { at: string; every: 'daily' }
    | { at: string; day: string; every: 'weekly' }
  export type Retention = { keep_for_days: number; keep_last: number }
  export type BackupSchedule = {
    cadence: Cadence
    created_at: string
    deployment_id: DeploymentId
    enabled: boolean
    method: BackupMethod
    organisation_id: OrganisationId
    retention: Retention
    updated_at: string
    zone: string
  }
  export type BackupScheduleResponse = { data: BackupSchedule }
  export type BillingAddressBody = {
    city: string
    country: string
    line1: string
    line2?: (string | null) | undefined
    postal_code: string
  }
  export type BillingAccountRequest = {
    address: BillingAddressBody
    email: string
    name: string
    siren?: (string | null) | undefined
    vat_number?: (string | null) | undefined
  }
  export type CardResponse = { brand: string; exp_month: number; exp_year: number; last4: string }
  export type PaymentMethodStatus = 'missing' | 'valid' | 'failing'
  export type BillingAccountResponse = {
    address: BillingAddressBody
    card?: (null | CardResponse) | undefined
    complete: boolean
    email: string
    name: string
    payment_method: PaymentMethodStatus
    siren?: (string | null) | undefined
    vat_number?: (string | null) | undefined
  }
  export type BillingPeriod = string
  export type HexColor = string
  export type BrandingColors = Partial<{
    error: null | HexColor
    links: null | HexColor
    page_background: null | HexColor
    primary: null | HexColor
    primary_text: null | HexColor
    text: null | HexColor
    widget_background: null | HexColor
  }>
  export type Radius = number
  export type Branding = Partial<{ colors: BrandingColors; radius: null | Radius }>
  export type BrandingColorsInput = Partial<{
    error: string | null
    links: string | null
    page_background: string | null
    primary: string | null
    primary_text: string | null
    text: string | null
    widget_background: string | null
  }>
  export type BrandingInput = Partial<{ colors: BrandingColorsInput; radius: number | null }>
  export type BrandingRealmsResponse = { data: Array<string> }
  export type BreakingRisk = 'none' | 'config' | 'breaking'
  export type Capacity = {
    cpu_millis: number
    max_deployments?: (number | null) | undefined
    memory_mib: number
    storage_gib: number
  }
  export type CertificatePayload = {
    certificate_pem: string
    fingerprint: string
    private_key_pem: string
  }
  export type ChangeAgentServerRequest = { enabled: boolean; name: string; url: string }
  export type ChangeSubscriptionRequest = { tier: string }
  export type ClaimActionsRequest = {
    deployment_ids: Array<DeploymentId>
    include_dataplane_actions?: boolean | undefined
    lease_seconds: number
    max: number
  }
  export type ClaimActionsResponse = { data: Array<Action> }
  export type CloudCredentialId = string
  export type Provider = 'scaleway'
  export type CloudCredentialResponse = {
    application_name?: (string | null) | undefined
    created_at: string
    id: string
    label: string
    provider: Provider
    scope_checked_at: string
  }
  export type ClusterMode = 'dev' | 'standard' | 'ha'
  export type ControlPlaneOfferId = string
  export type ControlPlaneKind = 'mutualized' | 'dedicated'
  export type Money = number
  export type ControlPlaneOffer = {
    id: ControlPlaneOfferId
    kind: ControlPlaneKind
    monthly_price: Money
  }
  export type NodeType = string
  export type Replication = number
  export type ClusterProfile = {
    control_plane: ControlPlaneOffer
    max_nodes: number
    min_nodes: number
    mode: ClusterMode
    node_type: NodeType
    replication: Replication
  }
  export type ClusterProfileRequest = {
    control_plane_id: string
    max_nodes: number
    min_nodes: number
    mode: ClusterMode
    node_type: string
    replication: number
  }
  export type Every = 'all'
  export type ComponentSelection = Every | Array<string>
  export type CostEstimate = { max: Money; min: Money }
  export type SealingJwk = {
    alg?: (string | null) | undefined
    d?: (string | null) | undefined
    e: string
    kty: string
    n: string
  }
  export type CreateAutonomousRequest = {
    description?: (string | null) | undefined
    name: string
    sealing_key: SealingJwk
  }
  export type DataPlaneMode = 'shared' | 'dedicated'
  export type Region = string
  export type CreateDataPlaneRequest = {
    capacity: Capacity
    mode: DataPlaneMode
    organisation_id?: (null | OrganisationId) | undefined
    region: Region
  }
  export type DistributionRequest =
    | { type: 'shared' }
    | { type: 'self_hosted' }
    | {
        credential_id: string
        profile: ClusterProfileRequest
        region: string
        type: 'customer_cloud'
      }
  export type CreateDeploymentRequest = {
    distribution?: (null | DistributionRequest) | undefined
    environment: string
    kind: string
    name: string
    offer: string
    region?: (string | null) | undefined
    tier?: (string | null) | undefined
    version: string
  }
  export type Distribution =
    | 'shared'
    | 'self_hosted'
    | { customer_cloud: { credential_id: CloudCredentialId; profile: ClusterProfile } }
  export type Environment = 'production' | 'staging' | 'development'
  export type IamSettings = Partial<{ branding: null | Branding }>
  export type MaintenanceWindow = { day: string; duration: number; start: string; timezone: string }
  export type DeploymentName = string
  export type NetworkAccess = { kind: 'open' } | { allowed: AllowList; kind: 'restricted' }
  export type Offer = 'free' | 'sandbox' | 'standard' | 'scale' | 'private'
  export type DeploymentResources = { cpu_millis: number; memory_mib: number; storage_gib: number }
  export type DeploymentStatus =
    | 'pending'
    | 'scheduling'
    | 'in_progress'
    | 'successful'
    | 'failed'
    | 'maintenance'
    | 'upgrade_required'
    | 'upgrading'
    | 'stopped'
    | 'deleting'
    | 'deleted'
  export type Topology = { database_instances: number; replicas: number }
  export type Deployment = {
    auto_upgrade: AutoUpgradePolicy
    created_at: string
    created_by: UserId
    dataplane_id?: DataPlaneId | undefined
    deleted_at?: (string | null) | undefined
    deployed_at?: (string | null) | undefined
    distribution: Distribution
    environment: Environment
    failure_reason?: (string | null) | undefined
    iam_settings: IamSettings
    id: DeploymentId
    kind: DeploymentKind
    last_restore_drill_seconds?: (number | null) | undefined
    last_verified_restore_at?: (string | null) | undefined
    log_shipping_enabled: boolean
    maintenance_window?: (null | MaintenanceWindow) | undefined
    name: DeploymentName
    namespace: string
    network_access: NetworkAccess
    offer?: (null | Offer) | undefined
    organisation_id: OrganisationId
    resources: DeploymentResources
    restored_from?: (null | BackupId) | undefined
    status: DeploymentStatus
    topology: Topology
    updated_at: string
    version: Version
  }
  export type CreateDeploymentResponse = { data: Deployment }
  export type CreateOrganisationRequest = { name: string }
  export type OrganisationLimits = {
    max_instances: number
    max_storage_gb: number
    max_users: number
  }
  export type OrganisationName = string
  export type Plan = 'Free' | 'Starter' | 'Business' | 'Enterprise'
  export type OrganisationSlug = string
  export type OrganisationStatus = 'Active' | 'Suspended' | 'Deleted'
  export type Organisation = {
    created_at: string
    deleted_at?: (string | null) | undefined
    id: OrganisationId
    limits: OrganisationLimits
    mcp_enabled: boolean
    name: OrganisationName
    owner_id: UserId
    plan: Plan
    slug: OrganisationSlug
    status: OrganisationStatus
    updated_at: string
  }
  export type CreateOrganisationResponse = { data: Organisation }
  export type CreateRoleRequest = {
    color?: (string | null) | undefined
    name: string
    permissions: number
  }
  export type CreateRoleResponse = { data: Role }
  export type ThemeShadow = 'none' | 'small' | 'large'
  export type ThemeBorders = Partial<{
    buttonBorderWeight: number | null
    buttonRadius: number | null
    inputBorderWeight: number | null
    inputRadius: number | null
    magicLinkButtonBorderWeight: number | null
    passkeyButtonBorderWeight: number | null
    socialButtonBorderWeight: number | null
    widgetBorderWeight: number | null
    widgetRadius: number | null
    widgetShadow: null | ThemeShadow
  }>
  export type HexColour = string
  export type ThemeColors = Partial<{
    bodyText: null | HexColour
    error: null | HexColour
    links: null | HexColour
    magicLinkButtonBackground: null | HexColour
    magicLinkButtonBorder: null | HexColour
    magicLinkButtonLabel: null | HexColour
    pageBackground: null | HexColour
    passkeyButtonBackground: null | HexColour
    passkeyButtonBorder: null | HexColour
    passkeyButtonLabel: null | HexColour
    primaryButton: null | HexColour
    primaryButtonLabel: null | HexColour
    secondaryButton: null | HexColour
    secondaryButtonLabel: null | HexColour
    socialButtonBackground: null | HexColour
    socialButtonBorder: null | HexColour
    socialButtonLabel: null | HexColour
    widgetBackground: null | HexColour
  }>
  export type ThemeFontStyle = { sizePct: number; weight: number }
  export type ThemeLinkStyle = 'normal' | 'underline'
  export type ThemeLinkFont = { sizePct: number; style: ThemeLinkStyle; weight: number }
  export type ThemeFonts = Partial<{
    baseSize: number | null
    body: null | ThemeFontStyle
    buttons: null | ThemeFontStyle
    inputLabels: null | ThemeFontStyle
    links: null | ThemeLinkFont
    subtitle: null | ThemeFontStyle
    title: null | ThemeFontStyle
    url: string | null
  }>
  export type ThemeSpacing = Partial<{
    fieldGap: number | null
    sectionGap: number | null
    widgetPadding: number | null
  }>
  export type ThemeTokens = Partial<{
    borders: null | ThemeBorders
    colors: null | ThemeColors
    fonts: null | ThemeFonts
    spacing: null | ThemeSpacing
  }>
  export type CreateThemeBody = { name: string; tokens: ThemeTokens }
  export type CredentialRequestData = { request_id: string }
  export type CredentialRequestResponse = { data: CredentialRequestData }
  export type CutoverRequest = { demote: string }
  export type CutoverResponseData = { demoted: Deployment; promoted: Deployment }
  export type CutoverResponse = { data: CutoverResponseData }
  export type DataPlaneAllocation =
    | 'shared'
    | { dedicated: { organisation_id: OrganisationId } }
    | {
        customer: {
          credential_id: CloudCredentialId
          deployment_id: DeploymentId
          organisation_id: OrganisationId
        }
      }
  export type HeraldBinding = { client_id: string; subject: string }
  export type DataPlaneStatus = 'provisioning' | 'active' | 'draining' | 'disabled' | 'failed'
  export type DataPlane = {
    allocation: DataPlaneAllocation
    capacity: Capacity
    created_at: string
    failure_reason?: (string | null) | undefined
    gateway_address?: (string | null) | undefined
    herald?: (null | HeraldBinding) | undefined
    id: DataPlaneId
    last_seen_at?: (string | null) | undefined
    operator_version?: (null | Version) | undefined
    region: Region
    status: DataPlaneStatus
  }
  export type DataPlaneResponse = { data: DataPlane }
  export type DataplaneSelection = Every | Array<DataPlaneId>
  export type DataplaneUpgradeActions = { actions: Array<Action>; dataplane_id: DataPlaneId }
  export type DataplaneUpgradesResponse = { data: Array<DataplaneUpgradeActions> }
  export type DeleteDeploymentResponse = { success: boolean }
  export type DeleteRoleResponse = { success: boolean }
  export type DeliveryStatus = 'pending' | 'delivering' | 'succeeded' | 'failed'
  export type DowntimeInterval = {
    duration_seconds?: (number | null) | undefined
    ended_at?: (string | null) | undefined
    started_at: string
  }
  export type DeploymentDowntime = {
    deployment_id: DeploymentId
    intervals: Array<DowntimeInterval>
  }
  export type DeploymentDowntimeResponse = { data: DeploymentDowntime }
  export type IamFeature =
    | 'sso_connectors'
    | 'mfa'
    | 'directory_federation'
    | 'custom_domain'
    | 'branding'
    | 'analytics'
    | 'compliance'
    | 'delegated_admin'
  export type DeploymentFeature = { feature: IamFeature; open: boolean }
  export type TierCode = string
  export type DeploymentFeaturesResponse = { features: Array<DeploymentFeature>; tier: TierCode }
  export type DeploymentView = Deployment & Partial<{ hostname: string | null }>
  export type DeploymentPowerResponse = { data: DeploymentView }
  export type QuotaKind = 'users' | 'mcp_servers' | 'policies' | 'webhooks'
  export type Quota = { max: number; type: 'limited' } | { type: 'unlimited' }
  export type DeploymentQuotaView = {
    enforced: boolean
    kind: QuotaKind
    overridden: boolean
    quota: Quota
  }
  export type DeploymentQuotasResponse = { data: Array<DeploymentQuotaView> }
  export type UptimeWindow = {
    covers_full_window: boolean
    uptime_percent?: (number | null) | undefined
  }
  export type DeploymentUptime = {
    deployment_id: DeploymentId
    uptime_24h: UptimeWindow
    uptime_30d: UptimeWindow
    uptime_7d: UptimeWindow
  }
  export type DeploymentUptimeResponse = { data: DeploymentUptime }
  export type Feature = 'customer_cloud' | 'agents'
  export type EnabledFeaturesResponse = { enabled: Array<Feature> }
  export type Ending = 'finished' | 'unreadable'
  export type Envelope = { alg: string; ct: string; ek: string; iv: string; v: number }
  export type EstateOwner = { id: OrganisationId; name: string }
  export type EstateDeployment = {
    deployment: Deployment
    organisation: EstateOwner
    region: Region
  }
  export type EstateDeploymentsResponse = {
    data: Array<EstateDeployment>
    next_cursor?: (null | DeploymentId) | undefined
  }
  export type EstimateClusterProfileRequest = {
    control_plane_id: string
    credential_id: string
    max_nodes: number
    min_nodes: number
    mode: ClusterMode
    node_type: string
    region: string
    replication: number
  }
  export type FeatureView = {
    description: string
    enabled_by_default: boolean
    key: Feature
    overrides_off: number
    overrides_on: number
  }
  export type FeatureResponse = { data: FeatureView }
  export type FeaturesResponse = { data: Array<FeatureView> }
  export type FirstInvoiceResponse = { amount: number; period: BillingPeriod }
  export type FleetActor =
    | { kind: 'operator'; subject: string }
    | { client_id: string; kind: 'api' }
    | { kind: 'system' }
  export type FleetAuditAction =
    | 'dataplane.registered'
    | 'dataplane.drained'
    | 'dataplane.disabled'
    | 'dataplane.returned_to_service'
    | 'dataplane.credential_reissued'
    | 'dataplane.removed'
    | 'operator.granted'
    | 'operator.revoked'
    | 'feature.default_changed'
  export type FleetAuditEntryId = string
  export type FleetTarget =
    | { id: DataPlaneId; kind: 'data_plane' }
    | { kind: 'operator'; subject: string }
    | { key: string; kind: 'feature' }
  export type FleetAuditEntry = {
    action: FleetAuditAction
    actor: FleetActor
    change?: (null | AuditChange) | undefined
    id: FleetAuditEntryId
    recorded_at: string
    target: FleetTarget
  }
  export type FromEmail = string
  export type FromName = string
  export type GetActionResponse = { data: Action }
  export type GetActiveUsersResponseData = Partial<{ active_users: number | null }>
  export type GetActiveUsersResponse = { data: GetActiveUsersResponseData }
  export type GetDataPlaneResponse = { data: DataPlane }
  export type ProvisioningStatus = 'provisioning' | 'ready' | 'failed'
  export type ProvisioningStep =
    | 'creating_infrastructure'
    | 'installing_data_plane'
    | 'setting_up_iam'
  export type Provisioning = {
    failure_reason?: (string | null) | undefined
    status: ProvisioningStatus
    step?: (null | ProvisioningStep) | undefined
  }
  export type GetDeploymentResponse = {
    data: DeploymentView
    provisioning?: (null | Provisioning) | undefined
  }
  export type UsageBucketResponse = { bucket: string; value: number }
  export type GetDeploymentUsageResponse = { data: Array<UsageBucketResponse> }
  export type GetRoleResponse = { data: Role }
  export type GetUserOrganisationsResponse = { data: Array<Organisation> }
  export type GrantOperatorRequest = { rights: Array<string> }
  export type HeaderName = string
  export type HeartbeatRequest = Partial<{
    certificate_fingerprint: string | null
    gateway_address: string | null
    operator_version: string | null
  }>
  export type HeartbeatResponseData = {
    certificate?: (null | CertificatePayload) | undefined
    recorded: boolean
  }
  export type HeartbeatResponse = { data: HeartbeatResponseData }
  export type HeldBackDataPlane = {
    id: DataPlaneId
    operator_version?: (null | Version) | undefined
  }
  export type Hosting = 'shared' | 'self_hosted' | 'customer_cloud'
  export type IamOperationBody =
    | {
        limit?: (number | null) | undefined
        page?: (number | null) | undefined
        search?: (string | null) | undefined
        type: 'applications.list'
      }
    | { id: string; type: 'applications.get' }
    | { type: 'admin_access.issue' }
    | { type: 'admin_user.issue' }
  export type IamPending = { status: string }
  export type IamRequestData = { request_id: string }
  export type IamRequestAccepted = { data: IamRequestData }
  export type IamRequestBody = {
    operation: IamOperationBody
    realm: string
    sealing_key: SealingJwk
  }
  export type IamSealedResult = { envelope: Envelope }
  export type IamResultResponse = { data: IamSealedResult } | { data: IamPending }
  export type IamSettingsRequest = { action_id: ActionId; created_at: string; status: ActionStatus }
  export type IamSettingsState = Partial<{
    branding: null | Branding
    request: null | IamSettingsRequest
  }>
  export type IamSettingsResponse = { data: IamSettingsState }
  export type InFlightUpgrade = {
    current: Version
    from: Version
    started_at: string
    steps: Array<Version>
    target: Version
  }
  export type ReleaseStatus = 'upcoming' | 'available' | 'deprecated' | 'withdrawn'
  export type IneligibilityReason =
    | { kind: 'not_installable'; status: ReleaseStatus }
    | { dataplane?: (null | Version) | undefined; kind: 'operator_too_old'; minimum: Version }
    | { kind: 'outside_rollout' }
  export type InvitedEmail = string
  export type InvitationId = string
  export type Invitation = {
    accepted_at?: (string | null) | undefined
    created_at: string
    email: InvitedEmail
    expires_at: string
    id: InvitationId
    invited_by?: (null | UserId) | undefined
    organisation_id: OrganisationId
    revoked_at?: (string | null) | undefined
    roles: Array<Role>
  }
  export type InvitationResponse = { data: Invitation }
  export type InviteRequest = { email: string; roles?: Array<string> | undefined }
  export type InviteResponse = { account_created: boolean; data: Invitation; token: string }
  export type ListActionsResponse = {
    data: Array<Action>
    next_cursor?: (string | null) | undefined
  }
  export type ListAuditLogResponse = {
    data: Array<AuditEntry>
    next_cursor?: (string | null) | undefined
  }
  export type ListBackupsResponse = { data: Array<Backup> }
  export type ListCloudProvidersResponse = { data: Array<Provider> }
  export type ListDataplanesResponse = { data: Array<DataPlane> }
  export type ListDeploymentsForDataPlaneResponse = { data: Array<Deployment> }
  export type ListDeploymentsResponse = { data: Array<DeploymentView> }
  export type ListFleetAuditLogResponse = {
    data: Array<FleetAuditEntry>
    next_cursor?: (string | null) | undefined
  }
  export type ListInvitationsResponse = { data: Array<Invitation> }
  export type ListMembersResponse = { data: Array<Member> }
  export type OfferAvailability = {
    offer: Offer
    open: boolean
    opened_by?: (null | Plan) | undefined
    resources: DeploymentResources
    shares_a_cluster: boolean
  }
  export type ListOffersResponse = { data: Array<OfferAvailability> }
  export type ListRegionsResponse = { data: Array<Region> }
  export type ReleaseNotes = string
  export type RolloutPercentage = number
  export type Rollout = {
    percentage: RolloutPercentage
    pilot_organisations: Array<OrganisationId>
    plans?: (Array<Plan> | null) | undefined
  }
  export type Release = {
    created_at: string
    id: ReleaseId
    minimum_operator_version?: (null | Version) | undefined
    notes: ReleaseNotes
    risk: BreakingRisk
    rollout: Rollout
    status: ReleaseStatus
    steps_through: Array<Version>
    updated_at: string
  }
  export type ReleaseInUse = Release & { deployments: number }
  export type ListReleasesInUseResponse = { data: Array<ReleaseInUse> }
  export type ListReleasesResponse = { data: Array<Release> }
  export type ListRolesResponse = { data: Array<Role> }
  export type SignalId = string
  export type SignalKind =
    | 'dataplane.heartbeat_stale'
    | 'deployment.unreachable'
    | 'backup.missing'
    | 'backup.failed'
    | 'drill.overdue'
    | 'action.stuck'
  export type SignalSubject =
    | { id: DataPlaneId; kind: 'dataplane' }
    | { id: DeploymentId; kind: 'deployment' }
    | { id: string; kind: 'action' }
  export type Signal = {
    closed_at?: (string | null) | undefined
    dedup_key: string
    id: SignalId
    kind: SignalKind
    last_seen_at: string
    message: string
    opened_at: string
    subject: SignalSubject
  }
  export type ListSignalsResponse = {
    data: Array<Signal>
    next_cursor?: (string | null) | undefined
  }
  export type StatementStatus =
    | 'zero'
    | 'held'
    | 'draft'
    | 'sent'
    | 'paid'
    | 'payment_failed'
    | 'uncollectible'
  export type StatementSummary = {
    hosted_invoice_url?: (string | null) | undefined
    period: BillingPeriod
    status: StatementStatus
    total: number
  }
  export type ListStatementsResponse = {
    current_period: BillingPeriod
    data: Array<StatementSummary>
  }
  export type TierResponse = {
    code: TierCode
    currency: string
    engines: Array<DeploymentKind>
    features: Array<IamFeature>
    first_invoice?: (null | FirstInvoiceResponse) | undefined
    hostings: Array<Hosting>
    monthly_price: number
    name: string
    offer: Offer
  }
  export type ListTiersResponse = { data: Array<TierResponse> }
  export type LogFacetBucket = { count: number; value: string }
  export type LogFacets = {
    deployment_id: Array<LogFacetBucket>
    level: Array<LogFacetBucket>
    source: Array<LogFacetBucket>
  }
  export type LogSignature = {
    count: number
    fingerprint: string
    is_new: boolean
    sample_message: string
  }
  export type LogGroupResult = { signatures: Array<LogSignature> }
  export type LogLine = { at: string; message: string; source: string }
  export type LogSearchBucket = { count: number; start: string }
  export type LogSearchHit = {
    deployment_id: DeploymentId
    level: string
    message: string
    source: string
    timestamp: string
  }
  export type LogSearchResult = {
    buckets: Array<LogSearchBucket>
    facets: LogFacets
    hits: Array<LogSearchHit>
    total_hits: number
  }
  export type MaintenanceWindowRequest = {
    day: string
    minutes: number
    start: string
    timezone: string
  }
  export type MemberResponse = { data: Member }
  export type MoveReleaseRequest = { status: ReleaseStatus }
  export type MoveTenantPlanRequest = { plan: string }
  export type MyPermissions = { permissions: number }
  export type MyPermissionsResponse = { data: MyPermissions }
  export type PlatformRight = 'view_estate' | 'operate_fleet' | 'act_on_tenant' | 'manage_operators'
  export type PlatformRights = Array<PlatformRight>
  export type MyRightsResponse = { data: PlatformRights }
  export type NetworkAccessResponse = { data: NetworkAccess }
  export type NodeOffer = { monthly_price: Money; node_type: NodeType }
  export type OfferDefaultView = { offer: Offer; quota: Quota }
  export type PlatformOperator = {
    granted_at: string
    granted_by?: (string | null) | undefined
    rights: PlatformRights
    subject: string
  }
  export type OperatorResponse = { data: PlatformOperator }
  export type OperatorsResponse = { data: Array<PlatformOperator> }
  export type OrganisationQuotaKind = 'deployments' | 'members'
  export type OrganisationResponse = { data: Organisation }
  export type OutcomeItemReport = { message?: (string | null) | undefined; phase: string }
  export type PaymentMethodSessionResponse = { url: string }
  export type ProviderEventsResponse = { received: boolean }
  export type ProviderOffers = {
    control_planes: Array<ControlPlaneOffer>
    node_types: Array<NodeOffer>
  }
  export type PublishReleaseRequest = {
    minimum_operator_version?: (string | null) | undefined
    notes?: string | undefined
    risk: BreakingRisk
    steps_through?: Array<string> | undefined
    version: string
  }
  export type PushLogsRequest = { ending?: (null | Ending) | undefined; lines: Array<LogLine> }
  export type PushLogsResponseData = { listening: boolean; relayed: number }
  export type PushLogsResponse = { data: PushLogsResponseData }
  export type PutAgentAccessRequest = { approval_required: boolean }
  export type PutAgentsRequest = { enabled: boolean; realm?: (string | null) | undefined }
  export type RegisterAgentServerRequest = {
    enabled?: (boolean | null) | undefined
    name: string
    slug: string
    url: string
  }
  export type RegisterCloudCredentialRequest = { label: string; provider: Provider; secret: string }
  export type RegisteredDataPlaneResponse = DataPlane &
    Partial<{ herald_client_id: string | null; herald_secret: string | null }>
  export type ReleaseAvailability = Release & {
    eligible: boolean
    reason?: (null | IneligibilityReason) | undefined
  }
  export type ReleaseAvailabilityResponse = { data: Array<ReleaseAvailability> }
  export type ReleaseHoldBacksResponse = { data: Array<HeldBackDataPlane> }
  export type ReleaseResponse = { data: Release }
  export type ReportArchiveRequest = Partial<{
    error: string | null
    finished_at: string | null
    key_name: string | null
    key_provider: string | null
    key_version: number | null
    method: string | null
    object_key: string | null
    postgres_major: number | null
    server_name: string | null
    size_bytes: string | null
    started_at: string | null
  }>
  export type ReportArchiveResponseData = Partial<{ backup_id: string | null }>
  export type ReportArchiveResponse = { data: ReportArchiveResponseData }
  export type ReportDrillOutcomeRequest = {
    duration_seconds?: (number | null) | undefined
    outcome: string
    reason?: (string | null) | undefined
  }
  export type ReportDrillOutcomeResponseData = Record<string, unknown>
  export type ReportDrillOutcomeResponse = { data: ReportDrillOutcomeResponseData }
  export type WebhookRequestReport = {
    id: string
    message?: (string | null) | undefined
    phase: string
  }
  export type WebhookSecretReport = { id: string; secret: string; version: number }
  export type WebhookStateReport = {
    ferriskey_id?: (string | null) | undefined
    id: string
    message?: (string | null) | undefined
    phase: string
    secret_version?: number | undefined
  }
  export type ReportOutcomeRequest = Partial<{
    clients: Array<AgentClientReport>
    clients_truncated: boolean
    credentials: Array<AgentCredentialReport>
    deployment_id: string | null
    envelope: Record<string, unknown> | null
    gateway_client_ready: boolean
    items: Array<OutcomeItemReport>
    kind: string | null
    mcp_url: string | null
    message: string | null
    outcome: string
    phase: string | null
    policies: Array<AgentPolicyReport>
    realm: string | null
    realms: Array<string>
    reason: string | null
    request_id: string | null
    requests: Array<WebhookRequestReport>
    revision: number | null
    secrets: Array<WebhookSecretReport>
    servers: Array<AgentServerReport>
    version: string | null
    webhooks: Array<WebhookStateReport>
  }>
  export type ReportOutcomeResponseData = { recorded: boolean }
  export type ReportOutcomeResponse = { data: ReportOutcomeResponseData }
  export type ReportedMetricPoint = { bucket: string; metric: string; value: number }
  export type ReportUsageMetricsRequest = { points: Array<ReportedMetricPoint> }
  export type ReportUsageMetricsResponseData = { recorded: number }
  export type ReportUsageMetricsResponse = { data: ReportUsageMetricsResponseData }
  export type RequestKind = 'rotate_secret' | 'retry_delivery'
  export type RequestPhase = 'pending' | 'done' | 'failed'
  export type RequestedUpgradeItem = {
    action_id: ActionId
    already_requested: boolean
    dataplane_id: DataPlaneId
  }
  export type RequestedUpgradesResponse = { data: Array<RequestedUpgradeItem> }
  export type ResizeClusterResponse = { data: ClusterProfile }
  export type RestoreBackupRequest = { name: string; region?: (string | null) | undefined }
  export type RestoreBackupResponse = { data: Deployment }
  export type ReviseReleaseRequest = {
    minimum_operator_version?: (string | null) | undefined
    notes?: string | undefined
    risk: BreakingRisk
    steps_through?: Array<string> | undefined
  }
  export type RolloutCoverage = { covered: number; total: number }
  export type RolloutCoverageResponse = { data: RolloutCoverage }
  export type RolloutRequest = {
    percentage: number
    pilot_organisations?: Array<string> | undefined
    plans?: (Array<string> | null) | undefined
  }
  export type RotateAutonomousRequest = { sealing_key: SealingJwk }
  export type ServiceIntent = 'draining' | 'disabled' | 'in_service'
  export type SetBackupScheduleRequest = {
    at: string
    day?: (string | null) | undefined
    enabled: boolean
    every: string
    keep_for_days: number
    keep_last: number
    zone: string
  }
  export type SetFeatureDefaultRequest = { enabled_by_default: boolean }
  export type SetIamSettingsRequest = Partial<{ branding: null | BrandingInput }>
  export type SetMemberRolesRequest = Partial<{ roles: Array<string> }>
  export type SetMemberRolesResponse = { data: Member }
  export type SetNetworkAccessRequest = Partial<{ allowed_cidrs: Array<string> }>
  export type SetNetworkAccessResponse = { data: Deployment }
  export type SetServiceRequest = { service: ServiceIntent }
  export type SetTenantFeatureRequest = Partial<{ enabled: boolean | null }>
  export type SetTenantOfferRequest = Partial<{ open: boolean | null }>
  export type SetTenantOrganisationQuotaRequest = Partial<{ quota: null | Quota }>
  export type SetTenantQuotaRequest = Partial<{ quota: null | Quota }>
  export type SetUpgradeSettingsRequest = {
    auto_upgrade: AutoUpgradePolicy
    maintenance_window?: (null | MaintenanceWindowRequest) | undefined
  }
  export type SmtpEncryption = 'tls' | 'starttls' | 'none'
  export type SmtpHost = string
  export type SmtpPort = number
  export type SmtpRemoved = Record<string, unknown>
  export type SmtpRequestBody = {
    encryption: SmtpEncryption
    from_email: string
    from_name: string
    host: string
    password?: (string | null) | undefined
    port: number
    username: string
  }
  export type SmtpUsername = string
  export type SmtpSettings = {
    encryption: SmtpEncryption
    from_email: FromEmail
    from_name: FromName
    host: SmtpHost
    port: SmtpPort
    username: SmtpUsername
  }
  export type SmtpState =
    | { phase: 'Pending' }
    | { phase: 'Applied' }
    | { message: string; phase: 'Failed' }
  export type SmtpView = SmtpSettings & {
    password_set: boolean
    state: SmtpState
    updated_at: string
  }
  export type SmtpResponse = Partial<{ data: null | SmtpView }>
  export type SmtpSavedResponse = { data: SmtpView }
  export type SpanHit = {
    deployment_id: DeploymentId
    duration_nanos: number
    kind: string
    name: string
    parent_span_id: string
    service_name: string
    span_id: string
    start_timestamp: string
    status_code: string
    status_message: string
    trace_id: string
  }
  export type StatementLineResponse = {
    amount: number
    covered_seconds: number
    deployment_id: string
    ends_at: string
    monthly_price: number
    starts_at: string
    tier: TierCode
  }
  export type StatementViewStatus =
    | 'estimate'
    | 'zero'
    | 'held'
    | 'draft'
    | 'sent'
    | 'paid'
    | 'payment_failed'
    | 'uncollectible'
  export type StatementResponse = {
    hosted_invoice_url?: (string | null) | undefined
    lines: Array<StatementLineResponse>
    period: BillingPeriod
    status: StatementViewStatus
    total: number
  }
  export type SubscriptionResponse = {
    ends_at?: (string | null) | undefined
    features: Array<IamFeature>
    monthly_price: number
    offer: Offer
    starts_at: string
    tier: TierCode
  }
  export type Tenant = { deployments: number; members: number; organisation: Organisation }
  export type TenantFeatureView = {
    default: boolean
    description: string
    effective: boolean
    key: Feature
    override?: (boolean | null) | undefined
  }
  export type TenantFeatureResponse = { data: TenantFeatureView }
  export type TenantFeaturesResponse = { data: Array<TenantFeatureView> }
  export type TenantOfferView = {
    effective: boolean
    offer: Offer
    override?: (boolean | null) | undefined
    plan_default: boolean
  }
  export type TenantOfferResponse = { data: TenantOfferView }
  export type TenantOffersResponse = { data: Array<TenantOfferView> }
  export type TenantOrganisationQuotaView = {
    description: string
    effective: Quota
    held: number
    kind: OrganisationQuotaKind
    override?: (null | Quota) | undefined
    plan_default: Quota
  }
  export type TenantOrganisationQuotaResponse = { data: TenantOrganisationQuotaView }
  export type TenantOrganisationQuotasResponse = { data: Array<TenantOrganisationQuotaView> }
  export type TenantQuotaView = {
    defaults: Array<OfferDefaultView>
    description: string
    enforced: boolean
    kind: QuotaKind
    override?: (null | Quota) | undefined
  }
  export type TenantQuotaResponse = { data: TenantQuotaView }
  export type TenantQuotasResponse = { data: Array<TenantQuotaView> }
  export type TenantResponse = { data: Tenant }
  export type TenantsResponse = {
    data: Array<Tenant>
    next_cursor?: (null | OrganisationId) | undefined
  }
  export type ThemeId = string
  export type ThemeName = string
  export type ThemeView = {
    active: boolean
    created_at: string
    id: ThemeId
    name: ThemeName
    tokens: ThemeTokens
    updated_at: string
  }
  export type ThemeResponse = { data: ThemeView }
  export type ThemeState =
    | { phase: 'Pending' }
    | { phase: 'Applied' }
    | { message: string; phase: 'Failed' }
  export type ThemeSync = ThemeState & { revision: number }
  export type ThemesDeactivated = Record<string, unknown>
  export type ThemesResponse = { data: Array<ThemeView>; state: null | ThemeSync }
  export type TraceDetail = { spans: Array<SpanHit>; trace_id: string }
  export type TraceFacetBucket = { count: number; value: string }
  export type TraceFacets = {
    service_name: Array<TraceFacetBucket>
    status_code: Array<TraceFacetBucket>
  }
  export type TraceSearchResult = {
    buckets: Array<LogSearchBucket>
    facets: TraceFacets
    hits: Array<SpanHit>
    total_hits: number
  }
  export type UpdateDeploymentRequest = Partial<{
    log_shipping_enabled: boolean | null
    name: string | null
  }>
  export type UpdateDeploymentResponse = { data: Deployment }
  export type UpdateOrganisationRequest = Partial<{ mcp_enabled: boolean | null }>
  export type UpdateRoleRequest = Partial<{
    color: string | null
    name: string | null
    permissions: number | null
  }>
  export type UpdateRoleResponse = { data: Role }
  export type UpdateThemeBody = Partial<{ name: string | null; tokens: null | ThemeTokens }>
  export type UpgradeDataplanesRequest = {
    components: ComponentSelection
    dataplane_ids: DataplaneSelection
    max_unavailable?: (number | null) | undefined
    strategy?: (string | null) | undefined
    target_version: string
  }
  export type UpgradeDeploymentRequest = { version: string }
  export type UpgradeDeploymentResponse = { change: string; data: Deployment }
  export type UpgradeInFlightResponse = Partial<{ data: null | InFlightUpgrade }>
  export type UpgradeSettingsResponse = { data: Deployment }
  export type WebhookEndpoint = string
  export type WebhookEvent = string
  export type WebhookId = string
  export type WebhookName = string
  export type WebhookRealm = string
  export type WebhookState =
    | { phase: 'Pending' }
    | { ferriskey_id: string; phase: 'Active' }
    | { phase: 'Failed'; reason: string }
  export type Webhook = {
    created_at: string
    deployment_id: DeploymentId
    description?: (string | null) | undefined
    endpoint: WebhookEndpoint
    events: Array<WebhookEvent>
    headers: Array<HeaderName>
    id: WebhookId
    name: WebhookName
    realm: WebhookRealm
    secret_received_at?: (string | null) | undefined
    secret_version?: (number | null) | undefined
    state: WebhookState
    updated_at: string
  }
  export type WebhookDelivery = {
    attempt_count: number
    created_at: string
    delivery_id: string
    event: string
    last_error?: (string | null) | undefined
    last_status_code?: (number | null) | undefined
    status: DeliveryStatus
    updated_at: string
    webhook_id: WebhookId
  }
  export type WebhookDeliveriesResponse = { data: Array<WebhookDelivery> }
  export type WebhookEventInfo = { group: string; name: string }
  export type WebhookEventsResponse = { data: Array<WebhookEventInfo> }
  export type WebhookHeaderRequest = { name: string; value?: (string | null) | undefined }
  export type WebhookRealmsResponse = { data: Array<string> }
  export type WebhookRequest = {
    created_at: string
    delivery_id?: (string | null) | undefined
    id: string
    kind: RequestKind
    message?: (string | null) | undefined
    phase: RequestPhase
    updated_at: string
    webhook_id: WebhookId
  }
  export type WebhookRequestBody = {
    description?: (string | null) | undefined
    endpoint: string
    events: Array<string>
    headers?: Array<WebhookHeaderRequest> | undefined
    name: string
    realm?: (string | null) | undefined
  }
  export type WebhookRequestResponse = { data: WebhookRequest }
  export type WebhookView = Webhook & { requests: Array<WebhookRequest> }
  export type WebhookResponse = { data: WebhookView }
  export type WebhookSecretData = { secret: string; version: number }
  export type WebhookSecretResponse = { data: WebhookSecretData }
  export type WebhooksResponse = { data: Array<WebhookView> }

  // </Schemas>
}

export namespace Endpoints {
  // <Endpoints>

  export type post_Provider_events_handler = {
    method: 'POST'
    path: '/billing/provider-events'
    requestFormat: 'json'
    parameters: {
      header: { 'Stripe-Signature': string }
      body: string
    }
    response: Schemas.ProviderEventsResponse
  }
  export type get_List_cloud_providers_handler = {
    method: 'GET'
    path: '/cloud-providers'
    requestFormat: 'json'
    parameters: never
    response: Schemas.ListCloudProvidersResponse
  }
  export type get_List_dataplanes_handler = {
    method: 'GET'
    path: '/dataplanes'
    requestFormat: 'json'
    parameters: never
    response: Schemas.ListDataplanesResponse
  }
  export type post_Create_dataplane_handler = {
    method: 'POST'
    path: '/dataplanes'
    requestFormat: 'json'
    parameters: {
      body: Schemas.CreateDataPlaneRequest
    }
    response: Schemas.RegisteredDataPlaneResponse
  }
  export type get_Get_dataplane_handler = {
    method: 'GET'
    path: '/dataplanes/{dataplane_id}'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }
    }
    response: Schemas.GetDataPlaneResponse
  }
  export type delete_Delete_dataplane_handler = {
    method: 'DELETE'
    path: '/dataplanes/{dataplane_id}'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }
    }
    response: unknown
  }
  export type post_Ack_dataplane_actions_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/actions:ack'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }

      body: Schemas.AckActionsRequest
    }
    response: Schemas.AckActionsResponse
  }
  export type post_Claim_actions_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/actions:claim'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }

      body: Schemas.ClaimActionsRequest
    }
    response: Schemas.ClaimActionsResponse
  }
  export type post_Reissue_herald_credential_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/credential'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }
    }
    response: Schemas.RegisteredDataPlaneResponse
  }
  export type get_List_deployments_for_dataplane_handler = {
    method: 'GET'
    path: '/dataplanes/{dataplane_id}/deployments'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ shard_index: number; shard_count: number; limit: number; cursor: string }>
      path: { dataplane_id: string }
    }
    response: Schemas.ListDeploymentsForDataPlaneResponse
  }
  export type post_Ack_actions_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/deployments/{deployment_id}/actions:ack'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string; deployment_id: string }

      body: Schemas.AckActionsRequest
    }
    response: Schemas.AckActionsResponse
  }
  export type post_Report_archive_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/deployments/{deployment_id}/archive'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string; deployment_id: string }

      body: Schemas.ReportArchiveRequest
    }
    response: Schemas.ReportArchiveResponse
  }
  export type post_Report_drill_outcome_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/deployments/{deployment_id}/drill'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string; deployment_id: string }

      body: Schemas.ReportDrillOutcomeRequest
    }
    response: Schemas.ReportDrillOutcomeResponse
  }
  export type post_Push_logs_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/deployments/{deployment_id}/logs/{session_id}'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string; deployment_id: string; session_id: string }

      body: Schemas.PushLogsRequest
    }
    response: Schemas.PushLogsResponse
  }
  export type post_Report_outcome_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/deployments/{deployment_id}/outcome'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string; deployment_id: string }

      body: Schemas.ReportOutcomeRequest
    }
    response: Schemas.ReportOutcomeResponse
  }
  export type post_Heartbeat_handler = {
    method: 'POST'
    path: '/dataplanes/{dataplane_id}/heartbeat'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }

      body: Schemas.HeartbeatRequest
    }
    response: Schemas.HeartbeatResponse
  }
  export type put_Set_service_handler = {
    method: 'PUT'
    path: '/dataplanes/{dataplane_id}/service'
    requestFormat: 'json'
    parameters: {
      path: { dataplane_id: string }

      body: Schemas.SetServiceRequest
    }
    response: Schemas.DataPlaneResponse
  }
  export type post_Report_usage_metrics_handler = {
    method: 'POST'
    path: '/deployments/{deployment_id}/usage-metrics'
    requestFormat: 'json'
    parameters: {
      path: { deployment_id: string }

      body: Schemas.ReportUsageMetricsRequest
    }
    response: Schemas.ReportUsageMetricsResponse
  }
  export type post_Accept_invitation_handler = {
    method: 'POST'
    path: '/invitations/accept'
    requestFormat: 'json'
    parameters: {
      body: Schemas.AcceptInvitationRequest
    }
    response: Schemas.AcceptInvitationResponse
  }
  export type post_Create_organisation_handler = {
    method: 'POST'
    path: '/organisations'
    requestFormat: 'json'
    parameters: {
      body: Schemas.CreateOrganisationRequest
    }
    response: Schemas.CreateOrganisationResponse
  }
  export type get_Get_organisation_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.OrganisationResponse
  }
  export type patch_Update_organisation_handler = {
    method: 'PATCH'
    path: '/organisations/{organisation_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.UpdateOrganisationRequest
    }
    response: Schemas.OrganisationResponse
  }
  export type get_List_audit_log_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/audit-log'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ cursor: string; limit: number }>
      path: { organisation_id: string }
    }
    response: Schemas.ListAuditLogResponse
  }
  export type get_Get_billing_account_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/billing/account'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.BillingAccountResponse
  }
  export type put_Put_billing_account_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/billing/account'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.BillingAccountRequest
    }
    response: Schemas.BillingAccountResponse
  }
  export type post_Payment_method_session_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/billing/payment-method-session'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.PaymentMethodSessionResponse
  }
  export type get_List_statements_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/billing/statements'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListStatementsResponse
  }
  export type get_Get_statement_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/billing/statements/{period}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; period: string }
    }
    response: Schemas.StatementResponse
  }
  export type get_List_tiers_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/billing/tiers'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListTiersResponse
  }
  export type get_List_cloud_credentials_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/cloud-credentials'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Array<Schemas.CloudCredentialResponse>
  }
  export type post_Register_cloud_credential_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/cloud-credentials'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.RegisterCloudCredentialRequest
    }
    response: Schemas.CloudCredentialResponse
  }
  export type delete_Delete_cloud_credential_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/cloud-credentials/{credential_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; credential_id: string }
    }
    response: unknown
  }
  export type get_List_provider_offers_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/cloud-credentials/{credential_id}/offers'
    requestFormat: 'json'
    parameters: {
      query: { region: string }
      path: { organisation_id: string; credential_id: string }
    }
    response: Schemas.ProviderOffers
  }
  export type post_Estimate_cluster_profile_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/cluster-profiles/estimate'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.EstimateClusterProfileRequest
    }
    response: Schemas.CostEstimate
  }
  export type get_List_deployments_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListDeploymentsResponse
  }
  export type post_Create_deployment_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.CreateDeploymentRequest
    }
    response: Schemas.CreateDeploymentResponse
  }
  export type get_Get_deployment_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.GetDeploymentResponse
  }
  export type delete_Delete_deployment_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.DeleteDeploymentResponse
  }
  export type patch_Update_deployment_handler = {
    method: 'PATCH'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.UpdateDeploymentRequest
    }
    response: Schemas.UpdateDeploymentResponse
  }
  export type get_List_actions_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/actions'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ cursor: string; limit: number }>
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.ListActionsResponse
  }
  export type get_Get_action_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/actions/{action_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; action_id: string }
    }
    response: Schemas.GetActionResponse
  }
  export type get_Get_active_users_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/active-users'
    requestFormat: 'json'
    parameters: {
      query: { window_minutes: number }
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.GetActiveUsersResponse
  }
  export type get_Get_agents_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AgentsResponse
  }
  export type put_Put_agents_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.PutAgentsRequest
    }
    response: Schemas.AgentsResponse
  }
  export type put_Put_agent_access_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/access'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.PutAgentAccessRequest
    }
    response: Schemas.AgentAccessResponse
  }
  export type post_Create_autonomous_agent_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/autonomous'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.CreateAutonomousRequest
    }
    response: Schemas.CredentialRequestResponse
  }
  export type post_Rotate_autonomous_secret_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/autonomous/{client_id}/rotate'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; client_id: string }

      body: Schemas.RotateAutonomousRequest
    }
    response: Schemas.CredentialRequestResponse
  }
  export type get_List_agent_clients_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AgentClientsResponse
  }
  export type delete_Delete_agent_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; client_id: string }
    }
    response: unknown
  }
  export type post_Approve_agent_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/approve'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; client_id: string }
    }
    response: unknown
  }
  export type post_Block_agent_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/block'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; client_id: string }
    }
    response: unknown
  }
  export type post_Unblock_agent_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/unblock'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; client_id: string }
    }
    response: unknown
  }
  export type get_Get_agent_credential_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/credentials/{request_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; request_id: string }
    }
    response: Schemas.AgentCredentialResponse
  }
  export type get_List_agent_decisions_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/decisions'
    requestFormat: 'json'
    parameters: {
      query: Partial<{
        from: string
        to: string
        decision: string
        tool: string
        subject: string
        agent: string
        limit: number
      }>
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AgentDecisionsResponse
  }
  export type get_List_agent_policies_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AgentPoliciesResponse
  }
  export type post_Create_agent_policy_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.AgentPolicyRequest
    }
    response: Schemas.AgentPolicyResponse
  }
  export type put_Update_agent_policy_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies/{policy_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; policy_id: string }

      body: Schemas.AgentPolicyRequest
    }
    response: Schemas.AgentPolicyResponse
  }
  export type delete_Delete_agent_policy_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies/{policy_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; policy_id: string }
    }
    response: unknown
  }
  export type get_List_agent_servers_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AgentServersResponse
  }
  export type post_Register_agent_server_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.RegisterAgentServerRequest
    }
    response: Schemas.AgentServerResponse
  }
  export type put_Update_agent_server_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; server_id: string }

      body: Schemas.ChangeAgentServerRequest
    }
    response: Schemas.AgentServerResponse
  }
  export type delete_Remove_agent_server_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; server_id: string }
    }
    response: unknown
  }
  export type post_Discover_agent_server_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}/discover'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; server_id: string }
    }
    response: Schemas.AgentServerDiscoveryAsked
  }
  export type get_Get_deployment_availability_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/availability'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ days: number }>
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.AvailabilityResponse
  }
  export type get_Get_backup_schedule_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/backup-schedule'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.BackupScheduleResponse
  }
  export type put_Set_backup_schedule_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/backup-schedule'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.SetBackupScheduleRequest
    }
    response: Schemas.BackupScheduleResponse
  }
  export type get_List_backups_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/backups'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.ListBackupsResponse
  }
  export type post_Ask_for_backup_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/backups'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: unknown
  }
  export type post_Restore_backup_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/backups/{backup_id}/restore'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; backup_id: string }

      body: Schemas.RestoreBackupRequest
    }
    response: Schemas.RestoreBackupResponse
  }
  export type get_List_branding_realms_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/realms'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.BrandingRealmsResponse
  }
  export type get_Get_smtp_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }
    }
    response: Schemas.SmtpResponse
  }
  export type put_Put_smtp_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }

      body: Schemas.SmtpRequestBody
    }
    response: Schemas.SmtpSavedResponse
  }
  export type delete_Delete_smtp_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }
    }
    response: Schemas.SmtpRemoved
  }
  export type get_List_themes_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }
    }
    response: Schemas.ThemesResponse
  }
  export type post_Create_theme_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }

      body: Schemas.CreateThemeBody
    }
    response: Schemas.ThemeResponse
  }
  export type post_Deactivate_themes_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/deactivate'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string }
    }
    response: Schemas.ThemesDeactivated
  }
  export type put_Update_theme_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string; theme_id: string }

      body: Schemas.UpdateThemeBody
    }
    response: Schemas.ThemeResponse
  }
  export type delete_Delete_theme_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string; theme_id: string }
    }
    response: unknown
  }
  export type post_Activate_theme_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}/activate'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; realm: string; theme_id: string }
    }
    response: Schemas.ThemeResponse
  }
  export type put_Resize_cluster_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/cluster-profile'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.ClusterProfileRequest
    }
    response: Schemas.ResizeClusterResponse
  }
  export type post_Cutover_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/cutover'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.CutoverRequest
    }
    response: Schemas.CutoverResponse
  }
  export type get_Get_deployment_features_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/features'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.DeploymentFeaturesResponse
  }
  export type get_Get_iam_settings_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/iam-settings'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.IamSettingsResponse
  }
  export type put_Set_iam_settings_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/iam-settings'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.SetIamSettingsRequest
    }
    response: Schemas.IamSettingsResponse
  }
  export type post_Create_iam_request_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/iam/requests'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.IamRequestBody
    }
    response: Schemas.IamRequestAccepted
  }
  export type get_Get_iam_request_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/iam/requests/{request_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; request_id: string }
    }
    response: Schemas.IamResultResponse
  }
  export type get_Read_logs_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/logs'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; since_minutes: number }
    }
    response: unknown
  }
  export type get_Get_network_access_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/network-access'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.NetworkAccessResponse
  }
  export type put_Set_network_access_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/network-access'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.SetNetworkAccessRequest
    }
    response: Schemas.SetNetworkAccessResponse
  }
  export type get_Get_deployment_quotas_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/quotas'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.DeploymentQuotasResponse
  }
  export type post_Start_deployment_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/start'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.DeploymentPowerResponse
  }
  export type post_Stop_deployment_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/stop'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.DeploymentPowerResponse
  }
  export type get_Get_subscription_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/subscription'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.SubscriptionResponse
  }
  export type put_Put_subscription_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/subscription'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.ChangeSubscriptionRequest
    }
    response: Schemas.SubscriptionResponse
  }
  export type get_Upgrade_in_flight_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.UpgradeInFlightResponse
  }
  export type post_Upgrade_deployment_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.UpgradeDeploymentRequest
    }
    response: Schemas.UpgradeDeploymentResponse
  }
  export type put_Set_upgrade_settings_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade-settings'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.SetUpgradeSettingsRequest
    }
    response: Schemas.UpgradeSettingsResponse
  }
  export type get_Get_deployment_usage_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/usage-metrics/{metric}'
    requestFormat: 'json'
    parameters: {
      query: { from: string; until: string }
      path: { organisation_id: string; deployment_id: string; metric: string }
    }
    response: Schemas.GetDeploymentUsageResponse
  }
  export type get_List_webhook_realms_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhook-realms'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.WebhookRealmsResponse
  }
  export type get_List_webhooks_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.WebhooksResponse
  }
  export type post_Create_webhook_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }

      body: Schemas.WebhookRequestBody
    }
    response: Schemas.WebhookResponse
  }
  export type get_Get_webhook_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; webhook_id: string }
    }
    response: Schemas.WebhookResponse
  }
  export type put_Update_webhook_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; webhook_id: string }

      body: Schemas.WebhookRequestBody
    }
    response: Schemas.WebhookResponse
  }
  export type delete_Delete_webhook_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; webhook_id: string }
    }
    response: unknown
  }
  export type get_List_webhook_deliveries_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/deliveries'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ status: string; from: string; until: string }>
      path: { organisation_id: string; deployment_id: string; webhook_id: string }
    }
    response: Schemas.WebhookDeliveriesResponse
  }
  export type post_Retry_webhook_delivery_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/deliveries/{delivery_id}/retry'
    requestFormat: 'json'
    parameters: {
      path: {
        organisation_id: string
        deployment_id: string
        webhook_id: string
        delivery_id: string
      }
    }
    response: Schemas.WebhookRequestResponse
  }
  export type get_Reveal_webhook_secret_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/secret'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; webhook_id: string }
    }
    response: Schemas.WebhookSecretResponse
  }
  export type post_Rotate_webhook_secret_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/secret/rotate'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string; webhook_id: string }
    }
    response: Schemas.WebhookRequestResponse
  }
  export type get_List_enabled_features_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/feature-flags'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.EnabledFeaturesResponse
  }
  export type get_List_invitations_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/invitations'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListInvitationsResponse
  }
  export type post_Invite_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/invitations'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.InviteRequest
    }
    response: Schemas.InviteResponse
  }
  export type delete_Revoke_invitation_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/invitations/{invitation_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; invitation_id: string }
    }
    response: Schemas.InvitationResponse
  }
  export type get_Group_logs_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/logs/group'
    requestFormat: 'json'
    parameters: {
      query: {
        from: string
        to: string
        level_floor: string
        q?: string | undefined
        deployment_id?: string | undefined
      }
      path: { organisation_id: string }
    }
    response: Schemas.LogGroupResult
  }
  export type get_Search_logs_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/logs/search'
    requestFormat: 'json'
    parameters: {
      query: {
        from: string
        to: string
        level_floor: string
        q?: string | undefined
        deployment_id?: string | undefined
      }
      path: { organisation_id: string }
    }
    response: Schemas.LogSearchResult
  }
  export type get_List_members_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/members'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListMembersResponse
  }
  export type get_Get_member_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/members/{user_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; user_id: string }
    }
    response: Schemas.MemberResponse
  }
  export type delete_Remove_member_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/members/{user_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; user_id: string }
    }
    response: unknown
  }
  export type put_Set_member_roles_handler = {
    method: 'PUT'
    path: '/organisations/{organisation_id}/members/{user_id}/roles'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; user_id: string }

      body: Schemas.SetMemberRolesRequest
    }
    response: Schemas.SetMemberRolesResponse
  }
  export type get_List_offers_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/offers'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListOffersResponse
  }
  export type get_My_permissions_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/permissions'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.MyPermissionsResponse
  }
  export type get_List_roles_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/roles'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.ListRolesResponse
  }
  export type post_Create_role_handler = {
    method: 'POST'
    path: '/organisations/{organisation_id}/roles'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.CreateRoleRequest
    }
    response: Schemas.CreateRoleResponse
  }
  export type get_Get_role_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/roles/{role_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; role_id: string }
    }
    response: Schemas.GetRoleResponse
  }
  export type delete_Delete_role_handler = {
    method: 'DELETE'
    path: '/organisations/{organisation_id}/roles/{role_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; role_id: string }
    }
    response: Schemas.DeleteRoleResponse
  }
  export type patch_Update_role_handler = {
    method: 'PATCH'
    path: '/organisations/{organisation_id}/roles/{role_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; role_id: string }

      body: Schemas.UpdateRoleRequest
    }
    response: Schemas.UpdateRoleResponse
  }
  export type get_Search_traces_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/traces/search'
    requestFormat: 'json'
    parameters: {
      query: {
        from: string
        to: string
        service_name?: string | undefined
        status_code?: string | undefined
        q?: string | undefined
        deployment_id?: string | undefined
      }
      path: { organisation_id: string }
    }
    response: Schemas.TraceSearchResult
  }
  export type get_Get_trace_handler = {
    method: 'GET'
    path: '/organisations/{organisation_id}/traces/{trace_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; trace_id: string }
    }
    response: Schemas.TraceDetail
  }
  export type get_List_fleet_audit_log_handler = {
    method: 'GET'
    path: '/platform/audit-log'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ cursor: string; limit: number }>
    }
    response: Schemas.ListFleetAuditLogResponse
  }
  export type post_Upgrade_dataplanes_handler = {
    method: 'POST'
    path: '/platform/dataplanes/upgrade'
    requestFormat: 'json'
    parameters: {
      body: Schemas.UpgradeDataplanesRequest
    }
    response: Schemas.RequestedUpgradesResponse
  }
  export type get_List_dataplane_upgrades_handler = {
    method: 'GET'
    path: '/platform/dataplanes/upgrades'
    requestFormat: 'json'
    parameters: never
    response: Schemas.DataplaneUpgradesResponse
  }
  export type get_List_estate_deployments_handler = {
    method: 'GET'
    path: '/platform/deployments'
    requestFormat: 'json'
    parameters: {
      query: Partial<{
        organisation_id: string
        dataplane_id: string
        region: string
        status: string
        limit: number
        cursor: string
      }>
    }
    response: Schemas.EstateDeploymentsResponse
  }
  export type get_Get_deployment_downtime_handler = {
    method: 'GET'
    path: '/platform/deployments/{deployment_id}/downtime'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ days: number }>
      path: { deployment_id: string }
    }
    response: Schemas.DeploymentDowntimeResponse
  }
  export type get_Get_deployment_uptime_handler = {
    method: 'GET'
    path: '/platform/deployments/{deployment_id}/uptime'
    requestFormat: 'json'
    parameters: {
      path: { deployment_id: string }
    }
    response: Schemas.DeploymentUptimeResponse
  }
  export type get_List_platform_features_handler = {
    method: 'GET'
    path: '/platform/features'
    requestFormat: 'json'
    parameters: never
    response: Schemas.FeaturesResponse
  }
  export type put_Set_feature_default_handler = {
    method: 'PUT'
    path: '/platform/features/{key}'
    requestFormat: 'json'
    parameters: {
      path: { key: string }

      body: Schemas.SetFeatureDefaultRequest
    }
    response: Schemas.FeatureResponse
  }
  export type get_List_operators_handler = {
    method: 'GET'
    path: '/platform/operators'
    requestFormat: 'json'
    parameters: never
    response: Schemas.OperatorsResponse
  }
  export type put_Grant_operator_handler = {
    method: 'PUT'
    path: '/platform/operators/{subject}'
    requestFormat: 'json'
    parameters: {
      path: { subject: string }

      body: Schemas.GrantOperatorRequest
    }
    response: Schemas.OperatorResponse
  }
  export type delete_Revoke_operator_handler = {
    method: 'DELETE'
    path: '/platform/operators/{subject}'
    requestFormat: 'json'
    parameters: {
      path: { subject: string }
    }
    response: unknown
  }
  export type get_List_tenants_handler = {
    method: 'GET'
    path: '/platform/organisations'
    requestFormat: 'json'
    parameters: {
      query: Partial<{ status: string; limit: number; cursor: string }>
    }
    response: Schemas.TenantsResponse
  }
  export type get_Get_tenant_handler = {
    method: 'GET'
    path: '/platform/organisations/{organisation_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.TenantResponse
  }
  export type get_List_tenant_features_handler = {
    method: 'GET'
    path: '/platform/organisations/{organisation_id}/features'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.TenantFeaturesResponse
  }
  export type put_Set_tenant_feature_handler = {
    method: 'PUT'
    path: '/platform/organisations/{organisation_id}/features/{key}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; key: string }

      body: Schemas.SetTenantFeatureRequest
    }
    response: Schemas.TenantFeatureResponse
  }
  export type get_List_tenant_offers_handler = {
    method: 'GET'
    path: '/platform/organisations/{organisation_id}/offers'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.TenantOffersResponse
  }
  export type put_Set_tenant_offer_handler = {
    method: 'PUT'
    path: '/platform/organisations/{organisation_id}/offers/{offer}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; offer: string }

      body: Schemas.SetTenantOfferRequest
    }
    response: Schemas.TenantOfferResponse
  }
  export type get_List_tenant_organisation_quotas_handler = {
    method: 'GET'
    path: '/platform/organisations/{organisation_id}/organisation-quotas'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.TenantOrganisationQuotasResponse
  }
  export type put_Set_tenant_organisation_quota_handler = {
    method: 'PUT'
    path: '/platform/organisations/{organisation_id}/organisation-quotas/{kind}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; kind: string }

      body: Schemas.SetTenantOrganisationQuotaRequest
    }
    response: Schemas.TenantOrganisationQuotaResponse
  }
  export type put_Move_tenant_plan_handler = {
    method: 'PUT'
    path: '/platform/organisations/{organisation_id}/plan'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }

      body: Schemas.MoveTenantPlanRequest
    }
    response: Schemas.TenantResponse
  }
  export type get_List_tenant_quotas_handler = {
    method: 'GET'
    path: '/platform/organisations/{organisation_id}/quotas'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string }
    }
    response: Schemas.TenantQuotasResponse
  }
  export type put_Set_tenant_quota_handler = {
    method: 'PUT'
    path: '/platform/organisations/{organisation_id}/quotas/{kind}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; kind: string }

      body: Schemas.SetTenantQuotaRequest
    }
    response: Schemas.TenantQuotaResponse
  }
  export type get_My_rights_handler = {
    method: 'GET'
    path: '/platform/rights'
    requestFormat: 'json'
    parameters: never
    response: Schemas.MyRightsResponse
  }
  export type get_List_signals_handler = {
    method: 'GET'
    path: '/platform/signals'
    requestFormat: 'json'
    parameters: {
      query: Partial<{
        kind: string
        subject_kind: string
        subject_id: string
        limit: number
        cursor: string
      }>
    }
    response: Schemas.ListSignalsResponse
  }
  export type get_List_regions_handler = {
    method: 'GET'
    path: '/regions'
    requestFormat: 'json'
    parameters: never
    response: Schemas.ListRegionsResponse
  }
  export type get_Release_availability_handler = {
    method: 'GET'
    path: '/releases/deployments/{organisation_id}/{deployment_id}'
    requestFormat: 'json'
    parameters: {
      path: { organisation_id: string; deployment_id: string }
    }
    response: Schemas.ReleaseAvailabilityResponse
  }
  export type get_List_releases_for_operator_handler = {
    method: 'GET'
    path: '/releases/operator/{kind}'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak' }
    }
    response: Schemas.ListReleasesInUseResponse
  }
  export type post_Publish_release_handler = {
    method: 'POST'
    path: '/releases/operator/{kind}'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak' }

      body: Schemas.PublishReleaseRequest
    }
    response: Schemas.ReleaseResponse
  }
  export type patch_Revise_release_handler = {
    method: 'PATCH'
    path: '/releases/operator/{kind}/{version}'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak'; version: string }

      body: Schemas.ReviseReleaseRequest
    }
    response: Schemas.ReleaseResponse
  }
  export type get_Release_hold_backs_handler = {
    method: 'GET'
    path: '/releases/operator/{kind}/{version}/hold-backs'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak'; version: string }
    }
    response: Schemas.ReleaseHoldBacksResponse
  }
  export type put_Widen_rollout_handler = {
    method: 'PUT'
    path: '/releases/operator/{kind}/{version}/rollout'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak'; version: string }

      body: Schemas.RolloutRequest
    }
    response: Schemas.ReleaseResponse
  }
  export type post_Preview_rollout_coverage_handler = {
    method: 'POST'
    path: '/releases/operator/{kind}/{version}/rollout/preview'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak'; version: string }

      body: Schemas.RolloutRequest
    }
    response: Schemas.RolloutCoverageResponse
  }
  export type put_Move_release_handler = {
    method: 'PUT'
    path: '/releases/operator/{kind}/{version}/status'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak'; version: string }

      body: Schemas.MoveReleaseRequest
    }
    response: Schemas.ReleaseResponse
  }
  export type get_List_releases_handler = {
    method: 'GET'
    path: '/releases/{kind}'
    requestFormat: 'json'
    parameters: {
      path: { kind: 'ferriskey' | 'keycloak' }
    }
    response: Schemas.ListReleasesResponse
  }
  export type get_Get_user_organisations_handler = {
    method: 'GET'
    path: '/users/@me/organisations'
    requestFormat: 'json'
    parameters: never
    response: Schemas.GetUserOrganisationsResponse
  }
  export type get_List_webhook_events_handler = {
    method: 'GET'
    path: '/webhook-events'
    requestFormat: 'json'
    parameters: never
    response: Schemas.WebhookEventsResponse
  }

  // </Endpoints>
}

// <EndpointByMethod>
export type EndpointByMethod = {
  post: {
    '/billing/provider-events': Endpoints.post_Provider_events_handler
    '/dataplanes': Endpoints.post_Create_dataplane_handler
    '/dataplanes/{dataplane_id}/actions:ack': Endpoints.post_Ack_dataplane_actions_handler
    '/dataplanes/{dataplane_id}/actions:claim': Endpoints.post_Claim_actions_handler
    '/dataplanes/{dataplane_id}/credential': Endpoints.post_Reissue_herald_credential_handler
    '/dataplanes/{dataplane_id}/deployments/{deployment_id}/actions:ack': Endpoints.post_Ack_actions_handler
    '/dataplanes/{dataplane_id}/deployments/{deployment_id}/archive': Endpoints.post_Report_archive_handler
    '/dataplanes/{dataplane_id}/deployments/{deployment_id}/drill': Endpoints.post_Report_drill_outcome_handler
    '/dataplanes/{dataplane_id}/deployments/{deployment_id}/logs/{session_id}': Endpoints.post_Push_logs_handler
    '/dataplanes/{dataplane_id}/deployments/{deployment_id}/outcome': Endpoints.post_Report_outcome_handler
    '/dataplanes/{dataplane_id}/heartbeat': Endpoints.post_Heartbeat_handler
    '/deployments/{deployment_id}/usage-metrics': Endpoints.post_Report_usage_metrics_handler
    '/invitations/accept': Endpoints.post_Accept_invitation_handler
    '/organisations': Endpoints.post_Create_organisation_handler
    '/organisations/{organisation_id}/billing/payment-method-session': Endpoints.post_Payment_method_session_handler
    '/organisations/{organisation_id}/cloud-credentials': Endpoints.post_Register_cloud_credential_handler
    '/organisations/{organisation_id}/cluster-profiles/estimate': Endpoints.post_Estimate_cluster_profile_handler
    '/organisations/{organisation_id}/deployments': Endpoints.post_Create_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/autonomous': Endpoints.post_Create_autonomous_agent_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/autonomous/{client_id}/rotate': Endpoints.post_Rotate_autonomous_secret_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/approve': Endpoints.post_Approve_agent_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/block': Endpoints.post_Block_agent_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}/unblock': Endpoints.post_Unblock_agent_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies': Endpoints.post_Create_agent_policy_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers': Endpoints.post_Register_agent_server_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}/discover': Endpoints.post_Discover_agent_server_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/backups': Endpoints.post_Ask_for_backup_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/backups/{backup_id}/restore': Endpoints.post_Restore_backup_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes': Endpoints.post_Create_theme_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/deactivate': Endpoints.post_Deactivate_themes_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}/activate': Endpoints.post_Activate_theme_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/cutover': Endpoints.post_Cutover_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/iam/requests': Endpoints.post_Create_iam_request_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/start': Endpoints.post_Start_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/stop': Endpoints.post_Stop_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade': Endpoints.post_Upgrade_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks': Endpoints.post_Create_webhook_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/deliveries/{delivery_id}/retry': Endpoints.post_Retry_webhook_delivery_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/secret/rotate': Endpoints.post_Rotate_webhook_secret_handler
    '/organisations/{organisation_id}/invitations': Endpoints.post_Invite_handler
    '/organisations/{organisation_id}/roles': Endpoints.post_Create_role_handler
    '/platform/dataplanes/upgrade': Endpoints.post_Upgrade_dataplanes_handler
    '/releases/operator/{kind}': Endpoints.post_Publish_release_handler
    '/releases/operator/{kind}/{version}/rollout/preview': Endpoints.post_Preview_rollout_coverage_handler
  }
  get: {
    '/cloud-providers': Endpoints.get_List_cloud_providers_handler
    '/dataplanes': Endpoints.get_List_dataplanes_handler
    '/dataplanes/{dataplane_id}': Endpoints.get_Get_dataplane_handler
    '/dataplanes/{dataplane_id}/deployments': Endpoints.get_List_deployments_for_dataplane_handler
    '/organisations/{organisation_id}': Endpoints.get_Get_organisation_handler
    '/organisations/{organisation_id}/audit-log': Endpoints.get_List_audit_log_handler
    '/organisations/{organisation_id}/billing/account': Endpoints.get_Get_billing_account_handler
    '/organisations/{organisation_id}/billing/statements': Endpoints.get_List_statements_handler
    '/organisations/{organisation_id}/billing/statements/{period}': Endpoints.get_Get_statement_handler
    '/organisations/{organisation_id}/billing/tiers': Endpoints.get_List_tiers_handler
    '/organisations/{organisation_id}/cloud-credentials': Endpoints.get_List_cloud_credentials_handler
    '/organisations/{organisation_id}/cloud-credentials/{credential_id}/offers': Endpoints.get_List_provider_offers_handler
    '/organisations/{organisation_id}/deployments': Endpoints.get_List_deployments_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}': Endpoints.get_Get_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/actions': Endpoints.get_List_actions_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/actions/{action_id}': Endpoints.get_Get_action_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/active-users': Endpoints.get_Get_active_users_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents': Endpoints.get_Get_agents_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients': Endpoints.get_List_agent_clients_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/credentials/{request_id}': Endpoints.get_Get_agent_credential_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/decisions': Endpoints.get_List_agent_decisions_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies': Endpoints.get_List_agent_policies_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers': Endpoints.get_List_agent_servers_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/availability': Endpoints.get_Get_deployment_availability_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/backup-schedule': Endpoints.get_Get_backup_schedule_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/backups': Endpoints.get_List_backups_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/realms': Endpoints.get_List_branding_realms_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp': Endpoints.get_Get_smtp_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes': Endpoints.get_List_themes_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/features': Endpoints.get_Get_deployment_features_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/iam-settings': Endpoints.get_Get_iam_settings_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/iam/requests/{request_id}': Endpoints.get_Get_iam_request_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/logs': Endpoints.get_Read_logs_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/network-access': Endpoints.get_Get_network_access_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/quotas': Endpoints.get_Get_deployment_quotas_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/subscription': Endpoints.get_Get_subscription_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade': Endpoints.get_Upgrade_in_flight_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/usage-metrics/{metric}': Endpoints.get_Get_deployment_usage_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhook-realms': Endpoints.get_List_webhook_realms_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks': Endpoints.get_List_webhooks_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}': Endpoints.get_Get_webhook_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/deliveries': Endpoints.get_List_webhook_deliveries_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}/secret': Endpoints.get_Reveal_webhook_secret_handler
    '/organisations/{organisation_id}/feature-flags': Endpoints.get_List_enabled_features_handler
    '/organisations/{organisation_id}/invitations': Endpoints.get_List_invitations_handler
    '/organisations/{organisation_id}/logs/group': Endpoints.get_Group_logs_handler
    '/organisations/{organisation_id}/logs/search': Endpoints.get_Search_logs_handler
    '/organisations/{organisation_id}/members': Endpoints.get_List_members_handler
    '/organisations/{organisation_id}/members/{user_id}': Endpoints.get_Get_member_handler
    '/organisations/{organisation_id}/offers': Endpoints.get_List_offers_handler
    '/organisations/{organisation_id}/permissions': Endpoints.get_My_permissions_handler
    '/organisations/{organisation_id}/roles': Endpoints.get_List_roles_handler
    '/organisations/{organisation_id}/roles/{role_id}': Endpoints.get_Get_role_handler
    '/organisations/{organisation_id}/traces/search': Endpoints.get_Search_traces_handler
    '/organisations/{organisation_id}/traces/{trace_id}': Endpoints.get_Get_trace_handler
    '/platform/audit-log': Endpoints.get_List_fleet_audit_log_handler
    '/platform/dataplanes/upgrades': Endpoints.get_List_dataplane_upgrades_handler
    '/platform/deployments': Endpoints.get_List_estate_deployments_handler
    '/platform/deployments/{deployment_id}/downtime': Endpoints.get_Get_deployment_downtime_handler
    '/platform/deployments/{deployment_id}/uptime': Endpoints.get_Get_deployment_uptime_handler
    '/platform/features': Endpoints.get_List_platform_features_handler
    '/platform/operators': Endpoints.get_List_operators_handler
    '/platform/organisations': Endpoints.get_List_tenants_handler
    '/platform/organisations/{organisation_id}': Endpoints.get_Get_tenant_handler
    '/platform/organisations/{organisation_id}/features': Endpoints.get_List_tenant_features_handler
    '/platform/organisations/{organisation_id}/offers': Endpoints.get_List_tenant_offers_handler
    '/platform/organisations/{organisation_id}/organisation-quotas': Endpoints.get_List_tenant_organisation_quotas_handler
    '/platform/organisations/{organisation_id}/quotas': Endpoints.get_List_tenant_quotas_handler
    '/platform/rights': Endpoints.get_My_rights_handler
    '/platform/signals': Endpoints.get_List_signals_handler
    '/regions': Endpoints.get_List_regions_handler
    '/releases/deployments/{organisation_id}/{deployment_id}': Endpoints.get_Release_availability_handler
    '/releases/operator/{kind}': Endpoints.get_List_releases_for_operator_handler
    '/releases/operator/{kind}/{version}/hold-backs': Endpoints.get_Release_hold_backs_handler
    '/releases/{kind}': Endpoints.get_List_releases_handler
    '/users/@me/organisations': Endpoints.get_Get_user_organisations_handler
    '/webhook-events': Endpoints.get_List_webhook_events_handler
  }
  delete: {
    '/dataplanes/{dataplane_id}': Endpoints.delete_Delete_dataplane_handler
    '/organisations/{organisation_id}/cloud-credentials/{credential_id}': Endpoints.delete_Delete_cloud_credential_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}': Endpoints.delete_Delete_deployment_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/clients/{client_id}': Endpoints.delete_Delete_agent_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies/{policy_id}': Endpoints.delete_Delete_agent_policy_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}': Endpoints.delete_Remove_agent_server_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp': Endpoints.delete_Delete_smtp_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}': Endpoints.delete_Delete_theme_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}': Endpoints.delete_Delete_webhook_handler
    '/organisations/{organisation_id}/invitations/{invitation_id}': Endpoints.delete_Revoke_invitation_handler
    '/organisations/{organisation_id}/members/{user_id}': Endpoints.delete_Remove_member_handler
    '/organisations/{organisation_id}/roles/{role_id}': Endpoints.delete_Delete_role_handler
    '/platform/operators/{subject}': Endpoints.delete_Revoke_operator_handler
  }
  put: {
    '/dataplanes/{dataplane_id}/service': Endpoints.put_Set_service_handler
    '/organisations/{organisation_id}/billing/account': Endpoints.put_Put_billing_account_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents': Endpoints.put_Put_agents_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/access': Endpoints.put_Put_agent_access_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/policies/{policy_id}': Endpoints.put_Update_agent_policy_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/agents/servers/{server_id}': Endpoints.put_Update_agent_server_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/backup-schedule': Endpoints.put_Set_backup_schedule_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/smtp': Endpoints.put_Put_smtp_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/branding/{realm}/themes/{theme_id}': Endpoints.put_Update_theme_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/cluster-profile': Endpoints.put_Resize_cluster_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/iam-settings': Endpoints.put_Set_iam_settings_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/network-access': Endpoints.put_Set_network_access_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/subscription': Endpoints.put_Put_subscription_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/upgrade-settings': Endpoints.put_Set_upgrade_settings_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}/webhooks/{webhook_id}': Endpoints.put_Update_webhook_handler
    '/organisations/{organisation_id}/members/{user_id}/roles': Endpoints.put_Set_member_roles_handler
    '/platform/features/{key}': Endpoints.put_Set_feature_default_handler
    '/platform/operators/{subject}': Endpoints.put_Grant_operator_handler
    '/platform/organisations/{organisation_id}/features/{key}': Endpoints.put_Set_tenant_feature_handler
    '/platform/organisations/{organisation_id}/offers/{offer}': Endpoints.put_Set_tenant_offer_handler
    '/platform/organisations/{organisation_id}/organisation-quotas/{kind}': Endpoints.put_Set_tenant_organisation_quota_handler
    '/platform/organisations/{organisation_id}/plan': Endpoints.put_Move_tenant_plan_handler
    '/platform/organisations/{organisation_id}/quotas/{kind}': Endpoints.put_Set_tenant_quota_handler
    '/releases/operator/{kind}/{version}/rollout': Endpoints.put_Widen_rollout_handler
    '/releases/operator/{kind}/{version}/status': Endpoints.put_Move_release_handler
  }
  patch: {
    '/organisations/{organisation_id}': Endpoints.patch_Update_organisation_handler
    '/organisations/{organisation_id}/deployments/{deployment_id}': Endpoints.patch_Update_deployment_handler
    '/organisations/{organisation_id}/roles/{role_id}': Endpoints.patch_Update_role_handler
    '/releases/operator/{kind}/{version}': Endpoints.patch_Revise_release_handler
  }
}

// </EndpointByMethod>

// <EndpointByMethod.Shorthands>
export type PostEndpoints = EndpointByMethod['post']
export type GetEndpoints = EndpointByMethod['get']
export type DeleteEndpoints = EndpointByMethod['delete']
export type PutEndpoints = EndpointByMethod['put']
export type PatchEndpoints = EndpointByMethod['patch']
// </EndpointByMethod.Shorthands>

// <ApiClientTypes>
export type EndpointParameters = {
  body?: unknown
  query?: Record<string, unknown>
  header?: Record<string, unknown>
  path?: Record<string, unknown>
}

export type MutationMethod = 'post' | 'put' | 'patch' | 'delete'
export type Method = 'get' | 'head' | 'options' | MutationMethod

type RequestFormat = 'json' | 'form-data' | 'form-url' | 'binary' | 'text'

export type DefaultEndpoint = {
  parameters?: EndpointParameters | undefined
  response: unknown
  responseHeaders?: Record<string, unknown>
}

export type Endpoint<TConfig extends DefaultEndpoint = DefaultEndpoint> = {
  operationId: string
  method: Method
  path: string
  requestFormat: RequestFormat
  parameters?: TConfig['parameters']
  meta: {
    alias: string
    hasParameters: boolean
    areParametersRequired: boolean
  }
  response: TConfig['response']
  responseHeaders?: TConfig['responseHeaders']
}

export type Fetcher = (
  method: Method,
  url: string,
  parameters?: EndpointParameters | undefined
) => Promise<Response>

type RequiredKeys<T> = {
  [P in keyof T]-?: undefined extends T[P] ? never : P
}[keyof T]

type MaybeOptionalArg<T> = RequiredKeys<T> extends never ? [config?: T] : [config: T]

// </ApiClientTypes>

// <ApiClient>
export class ApiClient {
  baseUrl: string = ''

  constructor(public fetcher: Fetcher) {}

  setBaseUrl(baseUrl: string) {
    this.baseUrl = baseUrl
    return this
  }

  parseResponse = async <T>(response: Response): Promise<T> => {
    const contentType = response.headers.get('content-type')
    if (contentType?.includes('application/json')) {
      return response.json()
    }
    return response.text() as unknown as T
  }

  // <ApiClient.post>
  post<Path extends keyof PostEndpoints, TEndpoint extends PostEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<TEndpoint['parameters']>
  ): Promise<TEndpoint['response']> {
    return this.fetcher('post', this.baseUrl + path, params[0]).then((response) =>
      this.parseResponse(response)
    ) as Promise<TEndpoint['response']>
  }
  // </ApiClient.post>

  // <ApiClient.get>
  get<Path extends keyof GetEndpoints, TEndpoint extends GetEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<TEndpoint['parameters']>
  ): Promise<TEndpoint['response']> {
    return this.fetcher('get', this.baseUrl + path, params[0]).then((response) =>
      this.parseResponse(response)
    ) as Promise<TEndpoint['response']>
  }
  // </ApiClient.get>

  // <ApiClient.delete>
  delete<Path extends keyof DeleteEndpoints, TEndpoint extends DeleteEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<TEndpoint['parameters']>
  ): Promise<TEndpoint['response']> {
    return this.fetcher('delete', this.baseUrl + path, params[0]).then((response) =>
      this.parseResponse(response)
    ) as Promise<TEndpoint['response']>
  }
  // </ApiClient.delete>

  // <ApiClient.put>
  put<Path extends keyof PutEndpoints, TEndpoint extends PutEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<TEndpoint['parameters']>
  ): Promise<TEndpoint['response']> {
    return this.fetcher('put', this.baseUrl + path, params[0]).then((response) =>
      this.parseResponse(response)
    ) as Promise<TEndpoint['response']>
  }
  // </ApiClient.put>

  // <ApiClient.patch>
  patch<Path extends keyof PatchEndpoints, TEndpoint extends PatchEndpoints[Path]>(
    path: Path,
    ...params: MaybeOptionalArg<TEndpoint['parameters']>
  ): Promise<TEndpoint['response']> {
    return this.fetcher('patch', this.baseUrl + path, params[0]).then((response) =>
      this.parseResponse(response)
    ) as Promise<TEndpoint['response']>
  }
  // </ApiClient.patch>

  // <ApiClient.request>
  /**
   * Generic request method with full type-safety for any endpoint
   */
  request<
    TMethod extends keyof EndpointByMethod,
    TPath extends keyof EndpointByMethod[TMethod],
    TEndpoint extends EndpointByMethod[TMethod][TPath],
  >(
    method: TMethod,
    path: TPath,
    ...params: MaybeOptionalArg<TEndpoint extends { parameters: infer Params } ? Params : never>
  ): Promise<
    Omit<Response, 'json'> & {
      /** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Request/json) */
      json: () => Promise<TEndpoint extends { response: infer Res } ? Res : never>
    }
  > {
    return this.fetcher(method, this.baseUrl + (path as string), params[0] as EndpointParameters)
  }
  // </ApiClient.request>
}

export function createApiClient(fetcher: Fetcher, baseUrl?: string) {
  return new ApiClient(fetcher).setBaseUrl(baseUrl ?? '')
}

/**
 Example usage:
 const api = createApiClient((method, url, params) =>
   fetch(url, { method, body: JSON.stringify(params) }).then((res) => res.json()),
 );
 api.get("/users").then((users) => console.log(users));
 api.post("/users", { body: { name: "John" } }).then((user) => console.log(user));
 api.put("/users/:id", { path: { id: 1 }, body: { name: "John" } }).then((user) => console.log(user));
*/

// </ApiClient
