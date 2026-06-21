// src/navigation/ProgramsStackNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProgramsHomeScreen from "../screens/ProgramsHomeScreen";
import SchoolBoardsScreen from "../screens/SchoolBoardsScreen";
import SkillsProgramsScreen from "../screens/SkillsProgramsScreen";
import SkillDetailScreen from "../screens/SkillDetailScreen";
import { stackScreenOptions } from "./navTheme";
import { skillsPrograms } from "../data/academy";

const Stack = createNativeStackNavigator();

export default function ProgramsStackNavigator() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="ProgramsHome"
        component={ProgramsHomeScreen}
        options={{ title: "Programs" }}
      />
      <Stack.Screen
        name="SchoolBoards"
        component={SchoolBoardsScreen}
        options={{ title: "School Boards" }}
      />
      <Stack.Screen
        name="SkillsPrograms"
        component={SkillsProgramsScreen}
        options={{ title: "Skills Programs" }}
      />
      <Stack.Screen
        name="SkillDetail"
        component={SkillDetailScreen}
        options={({ route }) => {
          const program = skillsPrograms.find((p) => p.id === route.params?.id);
          return { title: program ? program.title : "Program" };
        }}
      />
    </Stack.Navigator>
  );
}
