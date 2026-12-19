
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import RegistrationScreen from "../screens/RegistrationScreen";
import LoginScreen from "../screens/LoginScreen";
import SkillsScreen from "../screens/SkillsScreen";
import ResumeScreen from "../screens/ResumeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import EditProfileScreen from "../screens/EditProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ token }) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#2563EB" },
        headerTintColor: "#FFFFFF",
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#64748B",
      }}
    >
      <Tab.Screen name="Skills" component={SkillsScreen} />

      <Tab.Screen
        name="Resume"
        children={(props) => (
          <ResumeScreen
            {...props}
            route={{
              ...props.route,
              params: { token },
            }}
          />
        )}
      />

      <Tab.Screen
        name="Profile"
        children={(props) => (
          <ProfileScreen {...props} token={token} />
        )}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator({ token, onLogin }) {
  return (
    <Stack.Navigator>
      {!token ? (
        <>
          <Stack.Screen
            name="Register"
            component={RegistrationScreen}
            options={{ title: "Create Account" }}
          />

          <Stack.Screen name="Login" options={{ title: "Login" }}>
            {(props) => (
              <LoginScreen {...props} onLogin={onLogin} />
            )}
          </Stack.Screen>
        </>
      ) : (
        <>
          <Stack.Screen
            name="Main"
            options={{ headerShown: false }}
          >
            {() => <MainTabs token={token} />}
          </Stack.Screen>

          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{ title: "Edit Profile" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
