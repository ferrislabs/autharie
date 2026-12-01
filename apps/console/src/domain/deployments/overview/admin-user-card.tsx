import { useState } from 'react'
import { ExternalLink, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import type { IamView } from '@/domain/identity/iam/iam-view'
import { RESET_WARNING, type AdminUser } from './admin-user'
import { CopyButton, Field, Secret } from './credential-fields'

export interface AdminUserProps {
  consoleUrl: string
  view: IamView<AdminUser>
  onIssue: () => void
}

function Issued({ user, consoleUrl }: { user: AdminUser; consoleUrl: string }) {
  return (
    <div className='space-y-4'>
      <p
        role='alert'
        className='flex items-center gap-2 rounded-md border border-amber-500/30 bg-amber-500/5 px-3 py-2 text-sm'
      >
        <TriangleAlert className='h-4 w-4 shrink-0' />
        Shown once. You choose a new password at your first sign-in.
      </p>
      <Field label='Username'>
        <code className='min-w-0 flex-1 truncate font-mono text-sm'>{user.username}</code>
        <CopyButton value={user.username} label='Copy username' />
      </Field>
      <Secret label='Temporary password' value={user.password} />
      <Button asChild size='sm'>
        <a href={consoleUrl} target='_blank' rel='noreferrer'>
          <ExternalLink className='h-4 w-4' />
          Sign in to the admin console
        </a>
      </Button>
    </div>
  )
}

export function AdminUserCard({ consoleUrl, view, onIssue }: AdminUserProps) {
  const [confirming, setConfirming] = useState(false)

  return (
    <Card className='lg:col-span-3'>
      <CardHeader>
        <CardTitle>Your admin account</CardTitle>
        <CardDescription>
          Sign in to this deployment&apos;s FerrisKey admin console with your email. You get a
          temporary password to change at your first sign-in.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-4'>
        {view.phase === 'idle' && (
          <Button size='sm' onClick={() => setConfirming(true)}>
            Create my admin account
          </Button>
        )}
        {view.phase === 'loading' && (
          <p role='status' className='flex items-center gap-2 text-sm text-muted-foreground'>
            <Spinner className='size-4' />
            Asking the deployment… this takes a few seconds.
          </p>
        )}
        {view.phase === 'failed' && (
          <div className='space-y-3'>
            <p
              role='alert'
              className='rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive'
            >
              {view.message}
            </p>
            <Button size='sm' variant='outline' onClick={onIssue}>
              Try again
            </Button>
          </div>
        )}
        {view.phase === 'ready' && <Issued user={view.result} consoleUrl={consoleUrl} />}
      </CardContent>

      <Dialog open={confirming} onOpenChange={setConfirming}>
        <DialogContent className='sm:max-w-md'>
          <DialogHeader>
            <DialogTitle>Create my admin account</DialogTitle>
            <DialogDescription>{RESET_WARNING}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type='button' variant='ghost' onClick={() => setConfirming(false)}>
              Cancel
            </Button>
            <Button
              type='button'
              onClick={() => {
                setConfirming(false)
                onIssue()
              }}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
