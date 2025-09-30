import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/service/api";
import useFetch from "@/service/useFetch";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

export default function Index() {
  const router = useRouter();

  const {
    data: movies,
    error: moviesError,
    loading: moviesLoading,
  } = useFetch(() => fetchMovies({ query: "" }));

  return (
    <View style={{ backgroundColor: "#000" }}>
      <Image source={images.bg} style={{ position: "absolute", zIndex: 0 }} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
          minHeight: "100%",
          alignItems: "center",
        }}
      >
        <Image source={icons.logo} />
        <View style={{ height: 10 }} />

        {moviesLoading ? (
          <ActivityIndicator size={"large"} />
        ) : moviesError ? (
          <Text style={{ color: "#fff" }}>Error in Movies Loading</Text>
        ) : (
          <>
            <SearchBar
              placeholder="Search for a movie"
              onPress={() => {
                router.push("/(tabs)/search");
              }}
            />
            <View style={{ height: 10 }} />
            <Text style={{ color: "#fff", fontWeight: "800", fontSize: 15 }}>
              Latest Movies
            </Text>

            <FlatList
              data={movies}
              scrollEnabled={false}
              numColumns={3}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => <MovieCard {...item} />}
              contentContainerStyle={{
                paddingVertical: 20,
                paddingHorizontal: 10,
                gap: 20,
              }}
              columnWrapperStyle={{
                gap: 10,
                marginRight: 5,
              }}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}
