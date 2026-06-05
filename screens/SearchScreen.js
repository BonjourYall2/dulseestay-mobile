import { useState } from "react";

import {
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

export default function SearchScreen({ navigation }) {
  const [roomType, setRoomType] = useState("");

  const [purpose, setPurpose] = useState("");

  const [luxury, setLuxury] = useState("");

  return (
    <ImageBackground
      source={require("../assets/images/hotelbg.jpg")}
      style={styles.background}
      blurRadius={5}
    >
      <View style={styles.overlay} />

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#2D2D31" />
          </TouchableOpacity>

          <Text style={styles.title}>Search & Filter</Text>

          <View style={{ width: 28 }} />
        </View>

        {/* DATES */}

        <View style={styles.card}>
          <Text style={styles.label}>Check In</Text>

          <View style={styles.input}>
            <Text>May 28</Text>
          </View>

          <Text style={[styles.label, { marginTop: 20 }]}>Check Out</Text>

          <View style={styles.input}>
            <Text>May 29</Text>
          </View>

          <Text style={[styles.label, { marginTop: 20 }]}>Guests & Rooms</Text>

          <View style={styles.input}>
            <Text>2 Guests, 1 Room</Text>
          </View>
        </View>

        {/* ROOM TYPE */}

        <Text style={styles.sectionTitle}>Room Type</Text>

        <View style={styles.row}>
          {["Single", "Double", "Family", "Suite"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, roomType === item && styles.activeChip]}
              onPress={() => setRoomType(item)}
            >
              <Text
                style={roomType === item ? styles.activeText : styles.chipText}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* PURPOSE */}

        <Text style={styles.sectionTitle}>Purpose</Text>

        <View style={styles.row}>
          {["Business", "Vacation", "Family", "Couple"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, purpose === item && styles.activeChip]}
              onPress={() => setPurpose(item)}
            >
              <Text
                style={purpose === item ? styles.activeText : styles.chipText}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* LUXURY */}

        <Text style={styles.sectionTitle}>Luxury Level</Text>

        <View style={styles.row}>
          {["Budget", "Standard", "Premium", "Luxury"].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.chip, luxury === item && styles.activeChip]}
              onPress={() => setLuxury(item)}
            >
              <Text
                style={luxury === item ? styles.activeText : styles.chipText}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.searchBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.searchText}>Search Hotels</Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />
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
    marginBottom: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2D2D31",
  },

  card: {
    backgroundColor: "#DCCFC0",
    borderRadius: 22,
    padding: 20,
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#2D2D31",
  },

  input: {
    backgroundColor: "#EFE6DB",
    padding: 16,
    borderRadius: 15,
  },

  sectionTitle: {
    marginTop: 25,
    marginBottom: 15,
    fontSize: 20,
    fontWeight: "bold",
    color: "#2D2D31",
  },

  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  chip: {
    backgroundColor: "#DCCFC0",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 30,
  },

  activeChip: {
    backgroundColor: "#6B4F35",
  },

  chipText: {
    color: "#2D2D31",
  },

  activeText: {
    color: "#FFF",
    fontWeight: "600",
  },

  searchBtn: {
    backgroundColor: "#6B4F35",
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 40,
  },

  searchText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
