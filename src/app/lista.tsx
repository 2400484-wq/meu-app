import { router } from "expo-router";
import {
  Button,
  Image,
  ScrollView,
  Text,
  View,
} from "react-native";

export default function Lista() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#141414",
        padding: 15,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          color: "#E50914",
          textAlign: "center",
          marginBottom: 25,
        }}
      >
        Filmes Favoritos 🎬
      </Text>

      {/* Filme 1 */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#222",
          borderRadius: 15,
          padding: 10,
          marginBottom: 15,
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
          }}
          style={{
            width: 100,
            height: 150,
            borderRadius: 10,
          }}
        />

        <View
          style={{
            flex: 1,
            marginLeft: 15,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Vingadores: Ultimato
          </Text>

          <Text style={{ color: "#ccc", marginTop: 5 }}>
            ⭐ 9.5/10
          </Text>

          <Text
            style={{
              color: "#ccc",
              marginTop: 8,
            }}
          >
            Os heróis restantes unem forças para derrotar Thanos.
          </Text>
        </View>
      </View>

      {/* Filme 2 */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#222",
          borderRadius: 15,
          padding: 10,
          marginBottom: 15,
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/8/87/Batman_v_Superman_poster.jpg",
          }}
          style={{
            width: 100,
            height: 150,
            borderRadius: 10,
          }}
        />

        <View
          style={{
            flex: 1,
            marginLeft: 15,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Batman vs Superman
          </Text>

          <Text style={{ color: "#ccc", marginTop: 5 }}>
            ⭐ 8.8/10
          </Text>

          <Text
            style={{
              color: "#ccc",
              marginTop: 8,
            }}
          >
            Dois dos maiores heróis da DC entram em conflito.
          </Text>
        </View>
      </View>

      {/* Filme 3 */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#222",
          borderRadius: 15,
          padding: 10,
          marginBottom: 25,
          alignItems: "center",
        }}
      >
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/0/0c/Spider-Man_No_Way_Home_poster.jpg",
          }}
          style={{
            width: 100,
            height: 150,
            borderRadius: 10,
          }}
        />

        <View
          style={{
            flex: 1,
            marginLeft: 15,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Homem-Aranha
          </Text>

          <Text style={{ color: "#ccc", marginTop: 5 }}>
            ⭐ 9.2/10
          </Text>

          <Text
            style={{
              color: "#ccc",
              marginTop: 8,
            }}
          >
            Peter Parker enfrenta desafios vindos de outros universos.
          </Text>
        </View>
      </View>

      <Button
        title="Cadastro"
        onPress={() => router.push("/cadastro")}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Sobre o App"
          onPress={() => router.push("/sobre")}
        />
      </View>
    </ScrollView>
  );
}