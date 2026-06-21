// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import RootTabNavigator from "./src/navigation/RootTabNavigator";

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <RootTabNavigator />
    </NavigationContainer>
  );
}
