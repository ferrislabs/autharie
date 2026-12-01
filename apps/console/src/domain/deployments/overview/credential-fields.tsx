import { useState } from 'react'
import { Check, Copy, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)

  return (
    <Button
      type='button'
      variant='ghost'
      size='icon'
      aria-label={label}
      onClick={() => {
        void navigator.clipboard.writeText(value)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? <Check className='h-4 w-4' /> : <Copy className='h-4 w-4' />}
    </Button>
  )
}

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className='space-y-1'>
      <p className='text-xs font-medium text-muted-foreground'>{label}</p>
      <div className='flex items-center justify-between gap-2 rounded-md border px-3 py-1'>
        {children}
      </div>
    </div>
  )
}

export function Secret({ label, value }: { label: string; value: string }) {
  const [shown, setShown] = useState(false)
  const noun = label.toLowerCase()

  return (
    <Field label={label}>
      <code className='min-w-0 flex-1 truncate font-mono text-sm'>
        {shown ? value : '•'.repeat(24)}
      </code>
      <div className='flex shrink-0'>
        <Button
          type='button'
          variant='ghost'
          size='icon'
          aria-label={shown ? `Hide ${noun}` : `Reveal ${noun}`}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOff className='h-4 w-4' /> : <Eye className='h-4 w-4' />}
        </Button>
        <CopyButton value={value} label={`Copy ${noun}`} />
      </div>
    </Field>
  )
}
