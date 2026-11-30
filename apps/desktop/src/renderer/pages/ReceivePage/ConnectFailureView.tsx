import { StatusState } from '@sealdrop/components'
import { getConnectFailureStatus, type ConnectFailureCode } from '@sealdrop/domain'
import { useTranslation } from '@sealdrop/locales'

interface ConnectFailureViewProps {
  code: ConnectFailureCode
}

export function ConnectFailureView({ code }: ConnectFailureViewProps) {
  const { t } = useTranslation(['receive'])
  const status = getConnectFailureStatus(t, code)

  return (
    <div className='flex h-full items-center justify-center'>
      <StatusState {...status} />
    </div>
  )
}
