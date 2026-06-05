import { Ionicons } from "@expo/vector-icons";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";

import BookingConfirmationScreen from "./screens/BookingConfirmationScreen";
import BookingDetailsScreen from "./screens/BookingDetailsScreen";
import BookingFormScreen from "./screens/BookingsFormScreen";
import BookingsScreen from "./screens/BookingsScreen";
import FavoritesScreen from "./screens/FavoritesScreen";
import HomeScreen from "./screens/HomeScreen";
import PaymentScreen from "./screens/PaymentScreen";
import ProfileScreen from "./screens/ProfileScreen";
import RoomDetailsScreen from "./screens/RoomDetailsScreen";
import SearchScreen from "./screens/SearchScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: "#6B4F35",

        tabBarInactiveTintColor: "#9B8B7A",

        tabBarStyle: {
          height: 75,
          paddingTop: 8,
          paddingBottom: 10,
          borderTopWidth: 0,
          elevation: 10,
          backgroundColor: "#DCCFC0",
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case "Home":
              iconName = "home";
              break;

            case "Favorites":
              iconName = "heart";
              break;

            case "Bookings":
              iconName = "calendar";
              break;

            case "Profile":
              iconName = "person";
              break;

            default:
              iconName = "home";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="Favorites" component={FavoritesScreen} />

      <Tab.Screen name="Bookings" component={BookingsScreen} />

      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        {/* AUTH */}

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* MAIN APP */}

        <Stack.Screen name="Main" component={BottomTabs} />

        {/* SEARCH SCREEN */}

        <Stack.Screen name="Search" component={SearchScreen} />

        {/* ROOM DETAILS */}

        <Stack.Screen name="Favorites" component={FavoritesScreen} />
        <Stack.Screen name="RoomDetails" component={RoomDetailsScreen} />
        <Stack.Screen name="BookingForm" component={BookingFormScreen} />
        <Stack.Screen name="BookingDetails" component={BookingDetailsScreen} />
        <Stack.Screen name="Payment" component={PaymentScreen} />

        <Stack.Screen
          name="BookingConfirmation"
          component={BookingConfirmationScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
