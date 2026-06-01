import {
  Text,
  View,
} from "react-native";

export default function Sobre() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#141414",
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          color: "#E50914",
          marginBottom: 20,
        }}
      >
        Sobre o App
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 16,
          marginBottom: 10,
        }}
      >
        CineFavoritos é um aplicativo desenvolvido em React Native.
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 16,
          marginBottom: 10,
        }}
      >
        O objetivo do projeto é apresentar uma lista de filmes favoritos.
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 16,
        }}
      >
        Projeto criado para a disciplina de Desenvolvimento Mobile.
      </Text>
    </View>
  );
}