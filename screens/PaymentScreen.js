import { Ionicons } from "@expo/vector-icons";

import { addDoc, collection } from "firebase/firestore";
import { Alert } from "react-native";
import { auth, db } from "../firebase/config";

import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useState } from "react";

export default function PaymentScreen({ route, navigation }) {
  const {
    room,
    fullName,
    phoneNumber,
    guests,
    checkIn,
    checkOut,
    specialRequest,
  } = route.params;

  const [paymentMethod, setPaymentMethod] = useState("Card");

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const [gcashNumber, setGcashNumber] = useState("");
  const [paymayaNumber, setPaymayaNumber] = useState("");

  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  const handlePayNow = async () => {
    if (paymentMethod === "Card" && (!cardNumber || !expiryDate || !cvv)) {
      Alert.alert("Missing Information", "Please complete your card details.");
      return;
    }

    if (paymentMethod === "GCash" && !gcashNumber) {
      Alert.alert("Missing Information", "Please enter your GCash number.");
      return;
    }

    if (paymentMethod === "PayMaya" && !paymayaNumber) {
      Alert.alert("Missing Information", "Please enter your PayMaya number.");
      return;
    }

    if (paymentMethod === "Bank" && (!bankName || !accountNumber)) {
      Alert.alert("Missing Information", "Please enter your bank information.");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "bookings"), {
        roomId: room.id,
        roomName: room.name,
        location: room.location,
        image: room.image,
        price: room.price,

        fullName,
        phoneNumber,
        guests,

        checkIn,
        checkOut,

        specialRequest,

        paymentMethod,

        cardNumber,
        expiryDate,
        cvv,

        gcashNumber,
        paymayaNumber,

        bankName,
        accountNumber,

        userEmail: auth.currentUser?.email,

        status: "Pending",

        createdAt: new Date(),
      });

      navigation.replace("BookingConfirmation", {
        bookingId: docRef.id,
        room,
      });
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={30} color="#1f2a44" />
        </TouchableOpacity>

        <Text style={styles.title}>Payment</Text>

        <View style={styles.card}>
          <Text style={styles.roomName}>{room.name}</Text>
          <Text>{room.location}</Text>

          <Text style={styles.price}>₱{room.price}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Booking Summary</Text>

          <Text>Name: {fullName}</Text>
          <Text>Phone: {phoneNumber}</Text>
          <Text>Guests: {guests}</Text>
          <Text>Check In: {new Date(checkIn).toLocaleDateString()}</Text>
          <Text>Check Out: {new Date(checkOut).toLocaleDateString()}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payment Method</Text>

          <View style={styles.paymentGrid}>
            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "Card" && styles.selectedBtn,
              ]}
              onPress={() => setPaymentMethod("Card")}
            >
              <Text>Card</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "GCash" && styles.selectedBtn,
              ]}
              onPress={() => setPaymentMethod("GCash")}
            >
              <Text>GCash</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "PayMaya" && styles.selectedBtn,
              ]}
              onPress={() => setPaymentMethod("PayMaya")}
            >
              <Text>PayMaya</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.paymentBtn,
                paymentMethod === "Bank" && styles.selectedBtn,
              ]}
              onPress={() => setPaymentMethod("Bank")}
            >
              <Text>Bank</Text>
            </TouchableOpacity>
          </View>

          {paymentMethod === "Card" && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Card Number"
                value={cardNumber}
                onChangeText={setCardNumber}
              />

              <TextInput
                style={styles.input}
                placeholder="MM/YY"
                value={expiryDate}
                onChangeText={setExpiryDate}
              />

              <TextInput
                style={styles.input}
                placeholder="CVV"
                value={cvv}
                onChangeText={setCvv}
              />
            </>
          )}

          {paymentMethod === "GCash" && (
            <TextInput
              style={styles.input}
              placeholder="GCash Number"
              value={gcashNumber}
              onChangeText={setGcashNumber}
            />
          )}

          {paymentMethod === "PayMaya" && (
            <TextInput
              style={styles.input}
              placeholder="PayMaya Number"
              value={paymayaNumber}
              onChangeText={setPaymayaNumber}
            />
          )}

          {paymentMethod === "Bank" && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Bank Name"
                value={bankName}
                onChangeText={setBankName}
              />

              <TextInput
                style={styles.input}
                placeholder="Account Number"
                value={accountNumber}
                onChangeText={setAccountNumber}
              />
            </>
          )}
        </View>

        <TouchableOpacity style={styles.payButton} onPress={handlePayNow}>
          <Text style={styles.payButtonText}>PAY NOW</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4EFE6",
    padding: 20,
  },

  backButton: {
    marginTop: 10,
    marginBottom: 10,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },

  roomName: {
    fontSize: 22,
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  price: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 10,
  },

  paymentBtn: {
    backgroundColor: "#EFE5D6",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },

  payButton: {
    backgroundColor: "#000",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  payButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  paymentGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  selectedBtn: {
    borderWidth: 2,
    borderColor: "#007AFF",
  },

  input: {
    backgroundColor: "#F5F5F5",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
});
