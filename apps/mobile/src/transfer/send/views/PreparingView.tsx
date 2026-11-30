import { StyleSheet, View } from 'react-native'
import { WaitingState } from '@sealdrop/components'
import { SendIcon } from '@sealdrop/components/icons'
import { useTranslation } from '@sealdrop/locales'

export function PreparingView() {
  const { t } = useTranslation(['send'])

  return (
    <View style={styles.container}>
      <WaitingState
        icon={<SendIcon size={30} />}
        title={t('send:page.preparing.title')}
        description={t('send:page.preparing.description')}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 120
  }
})
