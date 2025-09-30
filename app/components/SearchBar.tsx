import { icons } from "@/constants/icons";
import React from "react";
import { Image, TextInput, View } from "react-native";

interface SearchBarProps {
  placeholder: string;
  onPress?: () => void;
  value: string;
  onChangeText: (text: string) => void;
}

const SearchBar = (props: SearchBarProps) => {
  const { placeholder, onPress, onChangeText, value } = props;
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#000",
        borderRadius: 20,
        width: 300,
        paddingHorizontal: 10,
        alignSelf: "center",
      }}
    >
      <Image
        source={icons.search}
        resizeMode="contain"
        style={{ tintColor: "#a8b5db" }}
      />
      <View style={{ width: 5 }} />
      <TextInput
        style={{
          flex: 1,
          color: "#fff",
        }}
        onPress={onPress}
        value={value}
        placeholder={placeholder}
        onChangeText={onChangeText}
        placeholderTextColor="#a8b5db"
      />
    </View>
  );
};

export default React.memo(SearchBar);
