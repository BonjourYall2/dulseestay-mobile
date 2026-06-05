import { useState } from "react";

import { Ionicons } from "@expo/vector-icons";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

export default function BookingFormScreen({ route, navigation }) {
  const room = route?.params?.room;

  if (!room) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>No room selected.</Text>
      </View>
    );
  }

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [guests, setGuests] = useState("1");

  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date());

  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showCheckOut, setShowCheckOut] = useState(false);

  const [specialRequest, setSpecialRequest] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={30} color="#1f2a44" />
        </TouchableOpacity>

        <Text style={styles.title}>Booking Form</Text>

        <View style={styles.card}>
          <Text style={styles.room}>{room.name}</Text>

          <Text style={styles.location}>📍 {room.location}</Text>

          <Text style={styles.price}>
            ₱{room.price}
            <Text style={styles.night}> / night</Text>
          </Text>
        </View>
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total Price</Text>

          <Text style={styles.totalPrice}>₱{room.price}</Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />

        <TextInput
          style={styles.input}
          placeholder="Guests"
          value={guests}
          onChangeText={setGuests}
        />

        <TouchableOpacity
          style={styles.dateBox}
          onPress={() => setShowCheckIn(true)}
        >
          <Text style={styles.dateLabel}>Check-In Date</Text>

          <Text style={styles.dateText}>{checkIn.toLocaleDateString()}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dateBox}
          onPress={() => setShowCheckOut(true)}
        >
          <Text style={styles.dateLabel}>Check-Out Date</Text>

          <Text style={styles.dateText}>{checkOut.toLocaleDateString()}</Text>
        </TouchableOpacity>

        <TextInput
          style={[
            styles.input,
            {
              height: 100,
            },
          ]}
          multiline
          placeholder="Special Request"
          value={specialRequest}
          onChangeText={setSpecialRequest}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Payment", {
              room,
              fullName,
              phoneNumber,
              guests,
              checkIn,
              checkOut,
              specialRequest,
            })
          }
        >
          <Text style={styles.buttonText}>
            {loading ? "Submitting..." : "Confirm Booking"}
          </Text>
        </TouchableOpacity>

        {showCheckIn && (
          <DateTimePicker
            value={checkIn}
            mode="date"
            onChange={(event, selectedDate) => {
              setShowCheckIn(false);

              if (selectedDate) {
                setCheckIn(selectedDate);
              }
            }}
          />
        )}

        {showCheckOut && (
          <DateTimePicker
            value={checkOut}
            mode="date"
            onChange={(event, selectedDate) => {
              setShowCheckOut(false);

              if (selectedDate) {
                setCheckOut(selectedDate);
              }
            }}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F4EFE6",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#DCCFC0",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  room: {
    fontSize: 18,
    fontWeight: "bold",
  },

  input: {
    backgroundColor: "#FFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#6B4F35",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  location: {
    color: "#666",
    marginTop: 8,
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6B4F35",
    marginTop: 10,
  },

  night: {
    fontSize: 14,
    color: "#666",
  },

  dateBox: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },

  dateLabel: {
    color: "#888",
    marginBottom: 5,
  },

  dateText: {
    fontSize: 16,
    fontWeight: "600",
  },

  totalBox: {
    backgroundColor: "#EFE5D6",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  totalLabel: {
    fontSize: 16,
    color: "#666",
  },

  totalPrice: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6B4F35",
    marginTop: 5,
  },

  backButton: {
    marginTop: 10,
    marginBottom: 10,
  },
});
