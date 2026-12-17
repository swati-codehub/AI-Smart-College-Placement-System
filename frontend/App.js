
import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  const [token, setToken] = useState(null);

  return (
    <NavigationContainer>
      <AppNavigator
        token={token}
        onLogin={(loginToken) => setToken(loginToken)}
      />
    </NavigationContainer>
  );
}
