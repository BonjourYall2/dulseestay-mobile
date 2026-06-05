import { Ionicons } from "@expo/vector-icons";

import { doc, updateDoc } from "firebase/firestore";

import { useState } from "react";

import { db } from "../firebase/config";

import DateTimePicker from "@react-native-community/datetimepicker";

import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function BookingDetailsScreen({ route, navigation }) {
  const booking = route?.params?.booking;

  const [checkIn, setCheckIn] = useState(booking.checkIn);
  const [checkOut, setCheckOut] = useState(booking.checkOut);

  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const [guests, setGuests] = useState(Number(booking.guests) || 1);

  const roomPrice = Number(booking.price) || 0;

  const checkInDate = checkIn?.seconds
    ? new Date(checkIn.seconds * 1000)
    : new Date(checkIn);

  const checkOutDate = checkOut?.seconds
    ? new Date(checkOut.seconds * 1000)
    : new Date(checkOut);

  const nights = Math.max(
    1,
    Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)),
  );

  const totalPrice = roomPrice * nights;

  const handleCancelBooking = async () => {
    try {
      await updateDoc(doc(db, "bookings", booking.id), {
        status: "Cancelled",
      });

      Alert.alert("Success", "Booking cancelled.");

      navigation.goBack();
    } catch (error) {
      console.log(error);
    }
  };

  if (!booking) {
    return (
      <View style={styles.center}>
        <Text>No booking found.</Text>
      </View>
    );
  }

  const handleSaveChanges = async () => {
    try {
      await updateDoc(doc(db, "bookings", booking.id), {
        guests,
        checkIn,
        checkOut,
      });

      Alert.alert("Success", "Booking updated successfully!");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F4EFE6",
      }}
    >
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: 100,
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{
            marginBottom: 10,
            marginTop: 20,
          }}
        >
          <Ionicons name="arrow-back" size={30} color="#1f2a44" />
        </TouchableOpacity>
        <Text style={styles.header}>Reservation Management</Text>
        <Text style={styles.bookingId}>Booking #{booking.id.slice(0, 8)}</Text>
        <Text style={styles.status}>{booking.status}</Text>
        <Image source={{ uri: booking.image }} style={styles.image} />
        <View style={styles.card}>
          <Text style={styles.hotelName}>{booking.roomName}</Text>

          <Text style={styles.location}>
            {booking.location || "No Location"}
          </Text>

          <View style={styles.row}>
            <View>
              <Text style={styles.label}>CHECK-IN</Text>

              <Text>{checkInDate.toLocaleDateString()}</Text>
            </View>

            <View>
              <Text style={styles.label}>CHECK-OUT</Text>

              <Text>{checkOutDate.toLocaleDateString()}</Text>
            </View>
          </View>

          <View style={{ marginTop: 20 }}>
            <Text style={styles.label}>PAYMENT METHOD</Text>

            <Text>{booking.paymentMethod || "N/A"}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.blackButton}
          onPress={() => setShowCheckInPicker(true)}
        >
          <Text style={styles.btnText}>CHANGE CHECK-IN</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.whiteButton}
          onPress={() => setShowCheckOutPicker(true)}
        >
          <Text>CHANGE CHECK-OUT</Text>
        </TouchableOpacity>

        {showCheckInPicker && (
          <DateTimePicker
            value={
              booking.checkIn?.seconds
                ? new Date(booking.checkIn.seconds * 1000)
                : new Date()
            }
            mode="date"
            onChange={(event, selectedDate) => {
              setShowCheckInPicker(false);

              if (selectedDate) {
                setCheckIn(selectedDate);
              }
            }}
          />
        )}
        {showCheckOutPicker && (
          <DateTimePicker
            value={checkOutDate}
            mode="date"
            onChange={(event, selectedDate) => {
              setShowCheckOutPicker(false);

              if (selectedDate) {
                setCheckOut(selectedDate);
              }
            }}
          />
        )}
        {showCheckOutPicker && (
          <DateTimePicker
            value={checkOutDate}
            mode="date"
            onChange={(event, selectedDate) => {
              setShowCheckOutPicker(false);

              if (selectedDate) {
                setCheckOut(selectedDate);
              }
            }}
          />
        )}
        <View style={styles.guestCard}>
          <Text style={styles.label}>CHANGE OCCUPANCY</Text>

          <View style={styles.guestSelector}>
            <TouchableOpacity
              onPress={() => guests > 1 && setGuests(Number(guests) - 1)}
              style={styles.circleBtn}
            >
              <Text>-</Text>
            </TouchableOpacity>

            <Text style={styles.guestCount}>{guests}</Text>

            <TouchableOpacity
              onPress={() => guests < 5 && setGuests(Number(guests) + 1)}
              style={styles.circleBtn}
            >
              <Text>+</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.blackButton}
            onPress={handleSaveChanges}
          >
            <Text style={styles.btnText}>UPDATE BOOKING</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Price Summary</Text>

          <Text>Price Per Night</Text>

          <Text>₱{roomPrice.toLocaleString()}</Text>

          <Text style={{ marginTop: 10 }}>Number of Nights</Text>

          <Text>{nights}</Text>

          <Text style={{ marginTop: 15 }}>Total Price</Text>

          <Text style={styles.price}>₱{totalPrice.toLocaleString()}</Text>
        </View>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={handleCancelBooking}
        >
          <Text style={styles.cancelText}>CANCEL RESERVATION</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F4EFE6",
    padding: 20,
    paddingBottom: 100,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    marginTop: 20,
    fontSize: 14,
    color: "#3B6EA5",
    fontWeight: "bold",
  },

  bookingId: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },

  status: {
    color: "#3B6EA5",
    marginTop: 10,
    marginBottom: 15,
    fontWeight: "bold",
  },

  image: {
    width: "100%",
    height: 220,
    borderRadius: 20,
  },

  card: {
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 20,
    padding: 20,
    marginTop: 15,
  },

  hotelName: {
    fontSize: 24,
    fontWeight: "bold",
  },

  location: {
    color: "#6D6D6D",
    marginTop: 5,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  label: {
    fontWeight: "bold",
    color: "#666",
  },

  blackButton: {
    backgroundColor: "#6B4F35",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },

  whiteButton: {
    borderWidth: 1,
    borderColor: "#6B4F35",
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
    backgroundColor: "rgba(234,226,214,0.95)",
  },

  summary: {
    backgroundColor: "rgba(234,226,214,0.95)",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  summaryTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },

  price: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 10,
  },

  cancelButton: {
    backgroundColor: "#C8102E",
    padding: 18,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 30,
    alignItems: "center",
  },

  btnText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  hotelCard: {
    padding: 20,
  },

  guestCard: {
    backgroundColor: "rgba(234,226,214,0.95)",
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
  },

  guestSelector: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DCCFC0",
    justifyContent: "center",
    alignItems: "center",
  },

  guestCount: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 25,
  },
  guestCard: {
    backgroundColor: "#FFF",
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
  },

  guestSelector: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },

  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EFE5D6",
    justifyContent: "center",
    alignItems: "center",
  },

  guestCount: {
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 25,
  },
});
