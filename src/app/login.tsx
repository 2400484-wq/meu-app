import { router } from "expo-router";
import { useState } from "react";
import {
  Button,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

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
          fontSize: 36,
          fontWeight: "bold",
          textAlign: "center",
          color: "#E50914",
          marginBottom: 10,
        }}
      >
        CineFavoritos 🎬
      </Text>

      <Text
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: 30,
          fontSize: 16,
        }}
      >
        Seus filmes favoritos em um só lugar
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 10,
          backgroundColor: "white",
          borderRadius: 10,
        }}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 20,
          backgroundColor: "white",
          borderRadius: 10,
        }}
      />

      <Button
        title="Entrar"
        onPress={() => router.push("/lista")}
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Cadastrar"
          onPress={() => router.push("/cadastro")}
        />
      </View>
    </View>
  );
}