import { useState } from "react";

import {
  addDoc,
  collection,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { auth, db } from "../firebase/config";

export default function RoomDetailsScreen({ route, navigation }) {
  const { room } = route.params;

  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const bookRoom = async () => {
    try {
      setLoading(true);

      await addDoc(collection(db, "bookings"), {
        roomId: room.id,
        roomName: room.name,
        location: room.location,
        price: room.price,
        image: room.image,

        userEmail: auth.currentUser?.email,

        userName: auth.currentUser?.email,

        status: "Pending",

        cancelReason: "",

        additionalComment: "",

        checkIn: new Date(),

        checkOut: new Date(),

        createdAt: new Date(),
      });

      await addDoc(collection(db, "notifications"), {
        type: "booking",

        title: "New Booking Request",

        message: `${auth.currentUser?.email} booked ${room.name}`,

        roomName: room.name,

        userEmail: auth.currentUser?.email,

        isRead: false,

        createdAt: new Date(),
      });

      Alert.alert("Booking Submitted", "Your booking request has been sent.");

      navigation.navigate("Main", {
        screen: "Bookings",
      });
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    try {
      const q = query(
        collection(db, "favorites"),
        where("roomId", "==", room.id),
        where("userEmail", "==", auth.currentUser?.email),
      );

      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        await deleteDoc(snapshot.docs[0].ref);

        setIsFavorite(false);

        Alert.alert("Removed", "Removed from favorites.");
      } else {
        await addDoc(collection(db, "favorites"), {
          roomId: room.id,
          roomName: room.name,
          image: room.image,
          location: room.location,
          price: room.price,

          userEmail: auth.currentUser?.email,

          createdAt: new Date(),
        });

        setIsFavorite(true);

        Alert.alert("Added", "Added to favorites.");
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* IMAGE */}

      <Image
        source={{
          uri: room.image,
        }}
        style={styles.image}
      />

      {/* BACK */}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={26} color="#111" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={26}
          color="red"
        />
      </TouchableOpacity>

      {/* CONTENT */}

      <View style={styles.content}>
        <Text style={styles.roomName}>{room.name}</Text>

        <View style={styles.locationRow}>
          <Ionicons name="location" size={16} color="#6B7280" />

          <Text style={styles.location}>{room.location}</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>₱{room.price}</Text>

          <Text style={styles.night}>/night</Text>
        </View>

        {/* DESCRIPTION */}

        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Ionicons name="people" size={24} color="#6B4F35" />
            <Text style={styles.infoValue}>{room.guests || "-"}</Text>
            <Text style={styles.infoLabel}>Guests</Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="resize" size={24} color="#6B4F35" />
            <Text style={styles.infoValue}>{room.area || "-"} sqm</Text>
            <Text style={styles.infoLabel}>Area</Text>
          </View>

          <View style={styles.infoItem}>
            <Ionicons name="bed" size={24} color="#6B4F35" />
            <Text style={styles.infoValue}>{room.bedType || "-"}</Text>
            <Text style={styles.infoLabel}>Bed Type</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>

        <Text style={styles.description}>
          {room.description || "No description available."}
        </Text>

        {/* AMENITIES */}

        <Text style={styles.sectionTitle}>Amenities</Text>

        <View style={styles.amenitiesContainer}>
          {Array.isArray(room.amenities) &&
            room.amenities.map((amenity, index) => (
              <View key={index} style={styles.amenity}>
                <Ionicons name="checkmark-circle" size={22} color="#6B4F35" />

                <Text>{amenity}</Text>
              </View>
            ))}
        </View>

        {/* BOOK */}

        <Text style={styles.sectionTitle}>Location</Text>

        <View style={styles.locationCard}>
          <Ionicons name="location" size={24} color="#6B4F35" />

          <Text style={styles.locationCardText}>
            {room.address || room.location}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.bookBtn}
          onPress={() => navigation.navigate("BookingForm", { room })}
        >
          <Text style={styles.bookText}>
            {loading ? "Booking..." : "Book Now"}
          </Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3E9DC",
  },

  image: {
    width: "100%",
    height: 320,
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "rgba(234,226,214,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },

  favoriteButton: {
    position: "absolute",
    top: 60,
    right: 20,
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "rgba(234,226,214,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    padding: 20,
  },

  roomName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  location: {
    marginLeft: 5,
    color: "#6B7280",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 20,
  },

  price: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#6B4F35",
  },

  night: {
    marginLeft: 5,
    color: "#6B7280",
    marginBottom: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 12,
    color: "#111827",
  },

  description: {
    color: "#6B7280",
    lineHeight: 24,
  },

  amenitiesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  amenity: {
    backgroundColor: "rgba(234,226,214,0.95)",
    padding: 15,
    borderRadius: 15,
    width: "47%",
    alignItems: "center",
    gap: 8,
  },

  bookBtn: {
    backgroundColor: "#6B4F35",
    padding: 18,
    borderRadius: 18,
    marginTop: 35,
    alignItems: "center",
  },

  bookText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  infoCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    backgroundColor: "rgba(234,226,214,0.95)",
    padding: 18,
    borderRadius: 18,
  },

  infoItem: {
    alignItems: "center",
    flex: 1,
  },

  infoValue: {
    marginTop: 8,
    fontWeight: "bold",
    textAlign: "center",
  },

  infoLabel: {
    color: "#666",
    fontSize: 12,
    marginTop: 4,
  },

  locationCard: {
    backgroundColor: "rgba(234,226,214,0.95)",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },

  locationCardText: {
    fontWeight: "600",
  },
});
