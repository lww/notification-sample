import { Button, StyleSheet, View } from "react-native"
import * as Notifications from "expo-notifications"
import * as Device from "expo-device"
import Constants from "expo-constants"

async function registerForPushNotificationsAsync() {
  if (!Device.isDevice) {
    console.log("Not a physical device")
    return null
  }

  console.log("Requesting permissions...")
  const permission = await Notifications.requestPermissionsAsync()
  console.log("Permission result:", permission)

  console.log("Requesting APNs token...")
  const apnsToken = await Notifications.getDevicePushTokenAsync()
  console.log("APNs token:", apnsToken)

  console.log("Requesting Expo push token...")
  const expoToken = await Notifications.getExpoPushTokenAsync({
    projectId: Constants.expoConfig?.extra?.eas?.projectId,
  })

  console.log("Expo token:", expoToken)
  return expoToken?.data ?? null
}

export default function App() {
  return (
    <View style={styles.container}>
      <Button
        onPress={registerForPushNotificationsAsync}
        title="Test Notifications"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
})
