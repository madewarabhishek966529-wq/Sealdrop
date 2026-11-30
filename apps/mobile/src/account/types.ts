import type { AccountModel } from '@sealdrop/domain'

export interface AccountPhaseProps {
  model: AccountModel
  errorText: string | null
  onDismiss: () => void
}
