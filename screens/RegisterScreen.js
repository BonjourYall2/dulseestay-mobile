import { useState } from "react";

import {
  Alert,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";

import { auth, db } from "../firebase/config";

WebBrowser.maybeCompleteAuthSession();

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [, , promptAsync] = Google.useIdTokenAuthRequest({
    expoClientId:
      "475211308930-phj1o7l2021kv8p9n89dovuc6h9dga1k.apps.googleusercontent.com",

    androidClientId:
      "475211308930-utjgclgpm6t9fs8j8a38l15pe352rsah.apps.googleusercontent.com",
  });

  const registerUser = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert("Missing Fields", "Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password Error", "Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name,
        email,
        role: "user",
        createdAt: new Date(),
      });

      Alert.alert("Success", "Account created successfully!");

      navigation.replace("Main");
    } catch (error) {
      Alert.alert("Registration Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/hotelbg.jpg")}
      style={styles.background}
      blurRadius={5}
    >
      <View style={styles.overlay} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* BACK BUTTON */}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={34} color="#111" />
          </TouchableOpacity>

          {/* TITLE */}

          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>

            <Text style={styles.subtitle}>sign up to get started</Text>
          </View>

          {/* NAME */}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>

            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* EMAIL */}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>

            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* PASSWORD */}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>

            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* CONFIRM PASSWORD */}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm Password</Text>

            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
            />
          </View>

          {/* REGISTER */}

          <TouchableOpacity
            style={styles.registerButton}
            onPress={registerUser}
            disabled={loading}
          >
            <Text style={styles.registerText}>
              {loading ? "Creating..." : "Register"}
            </Text>
          </TouchableOpacity>

          {/* GOOGLE */}

          <Text style={styles.continueText}>or continue with</Text>

          <TouchableOpacity
            style={styles.googleButton}
            onPress={() => promptAsync()}
          >
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
              }}
              style={styles.googleIcon}
            />

            <Text style={styles.googleText}>Google</Text>
          </TouchableOpacity>

          {/* LOGIN */}

          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.loginLink}>
              Already have an account? <Text style={styles.link}>Login</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.20)",
  },

  scroll: {
    flexGrow: 1,
    paddingHorizontal: 35,
    paddingTop: 60,
    paddingBottom: 50,
  },

  backButton: {
    marginBottom: 10,
    width: 50,
  },

  header: {
    alignItems: "center",
    marginBottom: 40,
  },

  title: {
    fontSize: 36,
    color: "#000",
    fontWeight: "400",
  },

  subtitle: {
    fontSize: 18,
    color: "#222",
    marginTop: 4,
  },

  inputGroup: {
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    color: "#000",
    marginBottom: 8,
  },

  input: {
    height: 52,
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 12,
    paddingHorizontal: 15,
  },

  registerButton: {
    height: 52,
    backgroundColor: "#2D2D31",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },

  registerText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },

  continueText: {
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
    fontSize: 16,
    color: "#000",
  },

  googleButton: {
    height: 52,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  googleIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },

  googleText: {
    fontSize: 18,
    color: "#000",
  },

  loginLink: {
    textAlign: "center",
    marginTop: 25,
    fontSize: 16,
    color: "#000",
  },

  link: {
    color: "#2563EB",
    fontWeight: "600",
  },
});
