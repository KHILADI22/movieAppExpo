import { Tabs } from "expo-router";
import React from "react";

import { icons } from "@/constants/icons";

import { Image, ImageSourcePropType } from "react-native";

const TabBarIcon = ({
  focused,
  source,
}: {
  focused: boolean;
  source: ImageSourcePropType;
}) => {
  if (focused) {
    return <Image tintColor="#1640d9" source={source} />;
  }
  return <Image tintColor="#151312" source={source} />;
};

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#fff",
          borderRadius: 10,
          position: "absolute",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} source={icons.home} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          headerShown: false,
          title: "Search",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} source={icons.search} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          headerShown: false,
          title: "Saved",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} source={icons.save} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <TabBarIcon focused={focused} source={icons.person} />
          ),
        }}
      />
    </Tabs>
  );
};

export default _layout;
