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

import { collection, onSnapshot, query, where } from "firebase/firestore";

import { auth, db } from "../firebase/config";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "favorites"),
      where("userEmail", "==", auth.currentUser?.email),
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setFavorites(data);
    });

    return unsubscribe;
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("RoomDetails", {
          room: {
            id: item.roomId,
            name: item.roomName,
            image: item.image,
            location: item.location,
            price: item.price,
          },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.roomName}</Text>
        <Text style={styles.location}>{item.location}</Text>
        <Text style={styles.price}>₱{item.price}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require("../assets/images/hotelbg.jpg")}
      style={{ flex: 1 }}
      blurRadius={4}
    >
      <View
        style={{
          ...StyleSheet.absoluteFillObject,
          backgroundColor: "rgba(210,190,165,0.20)",
        }}
      />

      <View style={styles.container}>
        <Text style={styles.title}>My Favorites</Text>

        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={styles.empty}>No favorite rooms yet.</Text>
          }
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "rgba(234,226,214,0.95)",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 180,
  },

  info: {
    padding: 15,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
  },

  location: {
    color: "#666",
    marginTop: 5,
  },

  price: {
    color: "#2563EB",
    fontWeight: "bold",
    marginTop: 10,
    fontSize: 18,
  },

  empty: {
    textAlign: "center",
    marginTop: 100,
    fontSize: 18,
    color: "#666",
  },
});
