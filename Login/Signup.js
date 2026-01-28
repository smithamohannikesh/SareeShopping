import React from 'react'
import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from '../Style/Style'
function Signup() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.container}>
        <Text>Signup Screen</Text>

    </View>
    </SafeAreaView>
  )
}
export default Signup
