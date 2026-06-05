import { useEffect, useState } from "react";

import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { collection, getDocs, query, where } from "firebase/firestore";

import { auth, db } from "../firebase/config";

import { useNavigation } from "@react-navigation/native";

export default function BookingsScreen() {
  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const navigation = useNavigation();

  const [selectedTab, setSelectedTab] = useState("Pending");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const q = query(
        collection(db, "bookings"),
        where("userEmail", "==", auth.currentUser?.email),
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBookings(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBookings = bookings.filter((booking) => {
    if (selectedTab === "Confirmed") {
      return booking.status === "Confirmed";
    }

    if (selectedTab === "Cancelled") {
      return booking.status === "Cancelled";
    }

    return booking.status === "Pending";
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require("../assets/images/hotelbg.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(244,239,230,0.55)",
        }}
      >
        <FlatList
          Vertical
          showsVerticalScrollIndicator={true}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.headerTitle}>My Bookings</Text>

              <Text style={styles.headerSubtitle}>
                Keep track of your bookings and upcoming stays.
              </Text>

              <View style={styles.tabs}>
                <TouchableOpacity
                  style={selectedTab === "Pending" && styles.activeTab}
                  onPress={() => setSelectedTab("Pending")}
                >
                  <Text
                    style={
                      selectedTab === "Pending"
                        ? styles.activeTabText
                        : styles.tabText
                    }
                  >
                    Pending
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={selectedTab === "Confirmed" && styles.activeTab}
                  onPress={() => setSelectedTab("Confirmed")}
                >
                  <Text
                    style={
                      selectedTab === "Confirmed"
                        ? styles.activeTabText
                        : styles.tabText
                    }
                  >
                    Confirmed
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={selectedTab === "Cancelled" && styles.activeTab}
                  onPress={() => setSelectedTab("Cancelled")}
                >
                  <Text
                    style={
                      selectedTab === "Cancelled"
                        ? styles.activeTabText
                        : styles.tabText
                    }
                  >
                    Cancelled
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          }
          data={filteredBookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            padding: 15,
          }}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text>No bookings yet.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View
                style={{
                  position: "absolute",
                  top: 15,
                  right: 15,
                  backgroundColor: "#6B4F35",
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                  borderRadius: 20,
                  zIndex: 10,
                }}
              >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>
                  {item.status || "CONFIRMED"}
                </Text>
              </View>
              <Image source={{ uri: item.image }} style={styles.hotelImage} />

              <Text style={styles.hotelName}>{item.roomName}</Text>

              <Text style={styles.location}>
                {item.location || "No Location"}
              </Text>

              <View style={styles.infoBox}>
                <Text>Room Type</Text>
                <Text>{item.roomType || item.roomName}</Text>

                <Text style={{ marginTop: 10 }}>Check In</Text>
                <Text>
                  {item.checkIn?.seconds
                    ? new Date(item.checkIn.seconds * 1000).toLocaleDateString()
                    : "N/A"}
                </Text>

                <Text style={{ marginTop: 10 }}>Check Out</Text>
                <Text>
                  {item.checkOut?.seconds
                    ? new Date(
                        item.checkOut.seconds * 1000,
                      ).toLocaleDateString()
                    : "N/A"}
                </Text>
              </View>

              <View style={styles.bottom}>
                <Text style={styles.price}>₱{item.price}</Text>

                <TouchableOpacity
                  style={styles.viewBtn}
                  onPress={() =>
                    navigation.navigate("BookingDetails", { booking: item })
                  }
                >
                  <Text style={styles.viewBtnText}>VIEW DETAILS</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 4,
  },

  image: {
    width: "100%",
    height: 220,
  },

  hotelName: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 15,
    marginHorizontal: 15,
  },

  location: {
    color: "#666",
    marginHorizontal: 15,
    marginTop: 5,
  },

  infoBox: {
    margin: 15,
    padding: 15,
    backgroundColor: "#DCCFC0",
    borderRadius: 10,
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingBottom: 15,
  },

  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#6B4F35",
  },

  viewBtn: {
    backgroundColor: "#6B4F35",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  viewBtnText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  hotelImage: {
    width: "100%",
    height: 220,
    resizeMode: "cover",
  },

  header: {
    paddingTop: 50,
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 15,
    marginBottom: 5,
  },

  tabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#DDD",
    paddingTop: 15,
    paddingBottom: 5,
  },

  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: "#6B4F35",
    paddingBottom: 5,
  },

  activeTabText: {
    color: "#6B4F35",
    fontWeight: "bold",
  },

  tabText: {
    color: "#666",
  },
});
