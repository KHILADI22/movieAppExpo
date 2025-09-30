import { Link } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity } from "react-native";

const MovieCard = (props: Movie) => {
  const { title, release_date, poster_path, overview, vote_average, id } =
    props;

  return (
    <Link href={`../movies/${id}`} asChild>
      <TouchableOpacity style={{ width: "31.7%" }}>
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://placehold.co/600x400/1a1a1a/ffffff.png",
          }}
          height={160}
          resizeMode="cover"
        />

        <Text style={{ color: "#fff", fontSize: 15 }} numberOfLines={1}>
          {title}
        </Text>
        <Text style={{ color: "#fff", fontSize: 10 }} numberOfLines={1}>
          {release_date?.split("-")?.[0]}
        </Text>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
