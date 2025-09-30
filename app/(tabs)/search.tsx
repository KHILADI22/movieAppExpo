import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchMovies } from "@/service/api";
import useFetch from "@/service/useFetch";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: movies,
    error: moviesError,
    loading: moviesLoading,
    reFetch: loadMovies,
    reset: resetMovies,
  } = useFetch(() => fetchMovies({ query: searchQuery }), false);

  const renderListHeader = useCallback(() => {
    return (
      <View style={{ alignItems: "center" }}>
        {moviesLoading ? (
          <ActivityIndicator
            size={"large"}
            color="#fff"
            style={{ marginTop: 20 }}
          />
        ) : moviesError ? (
          <Text style={{ color: "#fff" }}>Error in Movies Loading</Text>
        ) : (
          searchQuery.trim() &&
          movies?.length > 0 && ( // Only show text if there's a search query
            <Text style={{ color: "#fff" }}>
              {`Search results for "${searchQuery}"`}
            </Text>
          )
        )}
      </View>
    );
  }, [searchQuery, moviesLoading, moviesError, movies]);

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
      } else {
        resetMovies();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <View style={{ backgroundColor: "#000", flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <Image source={images.bg} style={{ position: "absolute", zIndex: 0 }} />
        <Image source={icons.logo} />
        <View style={{ height: 10 }} />
        <SearchBar
          placeholder="Search Movies..."
          value={searchQuery}
          onChangeText={setSearchQuery} // Direct function reference is cleaner
        />
        <View style={{ height: 10 }} />
        <FlatList
          data={movies}
          numColumns={3}
          scrollEnabled={false}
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
          ListHeaderComponent={renderListHeader}
          ListEmptyComponent={() =>
            !moviesLoading && !moviesError && searchQuery.trim() ? (
              <Text style={{ color: "#fff" }}>No movies found!</Text>
            ) : null
          }
        />
      </ScrollView>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({});
