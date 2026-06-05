import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function BookingConfirmationScreen({ navigation, route }) {
  const room = route?.params?.room;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Booking Confirmed!</Text>

        <Text style={styles.subtitle}>
          Your reservation has been submitted successfully.
        </Text>

        <Text style={styles.room}>{room?.name || "Room"}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Main", {
              screen: "Bookings",
            })
          }
        >
          <Text style={styles.buttonText}>VIEW MY BOOKINGS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.outlineButton}
          onPress={() =>
            navigation.navigate("Main", {
              screen: "Home",
            })
          }
        >
          <Text style={styles.outlineText}>BACK TO HOME</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFE6",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 25,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },

  room: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  outlineText: {
    fontWeight: "bold",
  },
});
