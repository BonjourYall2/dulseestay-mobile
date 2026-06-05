import { useEffect, useState } from "react";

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

import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";

import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
} from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase/config";

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // GOOGLE AUTH

  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    androidClientId:
      "475211308930-utjgclgpm6t9fs8j8a38l15pe352rsah.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;

      const credential = GoogleAuthProvider.credential(id_token);

      signInWithCredential(auth, credential)
        .then(async (userCredential) => {
          const user = userCredential.user;

          await setDoc(
            doc(db, "users", user.uid),
            {
              name: user.displayName,
              email: user.email,
              role: "user",
              profileImage: user.photoURL,
            },
            { merge: true },
          );

          navigation.replace("Main");
        })
        .catch((error) => {
          Alert.alert("Error", error.message);
        });
    }
  }, [response]);

  const loginUser = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      navigation.replace("Main");
    } catch (error) {
      Alert.alert("Login Failed", error.message);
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
          {/* TITLE */}

          <View style={styles.header}>
            <Text style={styles.welcome}>WELCOME to</Text>

            <Text style={styles.brand}>DulseeStay</Text>
          </View>

          {/* EMAIL */}

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>

            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder=""
              keyboardType="email-address"
              autoCapitalize="none"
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
              placeholder=""
            />
          </View>

          {/* LOGIN */}

          <TouchableOpacity style={styles.loginButton} onPress={loginUser}>
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* CONTINUE */}

          <Text style={styles.continueText}>or continue with</Text>

          {/* GOOGLE */}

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

            <Text style={styles.googleLabel}>Google</Text>
          </TouchableOpacity>

          {/* REGISTER */}

          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.registerText}>
              Don't have an account?{" "}
              <Text style={styles.registerLink}>Register</Text>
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
    backgroundColor: "rgba(255,255,255,0.25)",
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 35,
  },

  header: {
    alignItems: "center",
    marginBottom: 50,
  },

  welcome: {
    fontSize: 32,
    color: "#000",
    fontWeight: "400",
  },

  brand: {
    fontSize: 22,
    color: "#2563EB",
    marginTop: 8,
    fontWeight: "500",
  },

  inputGroup: {
    marginBottom: 28,
  },

  label: {
    fontSize: 16,
    color: "#000",
    marginBottom: 8,
  },

  input: {
    height: 50,
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 12,
    paddingHorizontal: 15,
  },

  loginButton: {
    height: 50,
    backgroundColor: "#2D2D31",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },

  loginText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "500",
  },

  continueText: {
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
    fontSize: 16,
    color: "#000",
  },

  googleButton: {
    height: 50,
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

  googleLabel: {
    fontSize: 18,
    color: "#000",
  },

  registerText: {
    textAlign: "center",
    marginTop: 25,
    fontSize: 16,
    color: "#000",
  },

  registerLink: {
    color: "#1D4ED8",
    fontWeight: "500",
  },
});
