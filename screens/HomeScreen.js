import { useEffect, useState } from "react";

import {
  Image,
  ImageBackground,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { collection, getDocs } from "firebase/firestore";

import { auth, db } from "../firebase/config";

function HomeScreen({ navigation }) {
  const [rooms, setRooms] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const getRooms = async () => {
    try {
      const data = await getDocs(collection(db, "rooms"));

      setRooms(
        data.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRooms();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);

    await getRooms();

    setRefreshing(false);
  };

  const popularRooms = rooms.slice(0, 3);

  return (
    <ImageBackground
      source={require("../assets/images/hotelbg.jpg")}
      style={styles.background}
      blurRadius={4}
    >
      <View style={styles.overlay} />

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Welcome,</Text>

            <Text style={styles.name}>
              {auth.currentUser?.email?.split("@")[0] || "Guest"}
            </Text>
          </View>

          <TouchableOpacity style={styles.notification}>
            <Ionicons name="notifications-outline" size={26} color="#111" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}

        <TouchableOpacity
          style={styles.searchContainer}
          onPress={() => navigation.navigate("Search")}
        >
          <Ionicons name="search-outline" size={22} color="#6B7280" />

          <Text style={styles.searchText}>Search hotels...</Text>
        </TouchableOpacity>

        {/* HERO */}

        <View style={styles.heroCard}>
          <Image
            source={require("../assets/images/hotelbg.jpg")}
            style={styles.heroImage}
          />

          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Discover Your Perfect Stay</Text>

            <Text style={styles.heroSubtitle}>
              Luxury rooms at affordable prices
            </Text>
          </View>
        </View>

        {/* POPULAR */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Rooms</Text>

          <TouchableOpacity onPress={() => navigation.navigate("Bookings")}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>

        {popularRooms.map((room) => (
          <TouchableOpacity
            key={room.id}
            style={styles.roomCard}
            onPress={() =>
              navigation.navigate("RoomDetails", {
                room,
              })
            }
          >
            <Image
              source={{
                uri: room.image,
              }}
              style={styles.roomImage}
            />

            <View style={styles.roomContent}>
              <Text style={styles.roomName}>{room.name}</Text>

              <View style={styles.locationRow}>
                <Ionicons name="location" size={14} color="#6B7280" />

                <Text style={styles.location}>{room.location}</Text>
              </View>

              <View style={styles.bottomRow}>
                <Text style={styles.price}>₱{room.price}</Text>

                <View style={styles.rating}>
                  <Ionicons name="star" size={14} color="#FBBF24" />

                  <Text>4.9</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* RECOMMENDED */}

        <Text
          style={[
            styles.sectionTitle,
            {
              marginTop: 30,
            },
          ]}
        >
          Recommended For You
        </Text>

        {rooms.map((room) => (
          <TouchableOpacity
            key={`rec-${room.id}`}
            style={styles.recommendedCard}
            onPress={() =>
              navigation.navigate("RoomDetails", {
                room,
              })
            }
          >
            <Image
              source={{
                uri: room.image,
              }}
              style={styles.recommendedImage}
            />

            <View style={styles.recommendedInfo}>
              <Text style={styles.recommendedName}>{room.name}</Text>

              <Text style={styles.recommendedLocation}>{room.location}</Text>

              <Text style={styles.recommendedPrice}>
                ₱{room.price}
                /night
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        <View
          style={{
            height: 30,
          }}
        />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(210,190,165,0.20)",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 60,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  welcome: {
    fontSize: 16,
    color: "#374151",
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111827",
  },

  notification: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(234,226,214,0.95)",
  },

  searchContainer: {
    marginTop: 25,
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 18,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  searchText: {
    marginLeft: 10,
    color: "#6B7280",
    fontSize: 16,
  },

  heroCard: {
    marginTop: 25,
    height: 220,
    borderRadius: 25,
    overflow: "hidden",
  },

  heroImage: {
    width: "100%",
    height: "100%",
  },

  heroOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.35)",
  },

  heroTitle: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
  },

  heroSubtitle: {
    color: "#FFF",
    marginTop: 5,
  },

  section: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },

  seeAll: {
    color: "#2563EB",
    fontWeight: "600",
  },

  roomCard: {
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 20,
  },

  roomImage: {
    width: "100%",
    height: 200,
  },

  roomContent: {
    padding: 16,
  },

  roomName: {
    fontSize: 20,
    fontWeight: "bold",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  location: {
    marginLeft: 5,
    color: "#6B7280",
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },

  price: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6B4F35",
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  recommendedCard: {
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 20,
    flexDirection: "row",
    overflow: "hidden",
    marginTop: 15,
  },

  recommendedImage: {
    width: 120,
    height: 120,
  },

  recommendedInfo: {
    flex: 1,
    padding: 15,
    justifyContent: "space-between",
  },

  recommendedName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  recommendedLocation: {
    color: "#6B7280",
  },

  recommendedPrice: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default HomeScreen;
