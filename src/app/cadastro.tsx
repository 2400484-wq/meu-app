import { router } from "expo-router";
import { useState } from "react";
import {
  Button,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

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
          marginBottom: 25,
          textAlign: "center",
        }}
      >
        Cadastro de Usuário 👤
      </Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 10,
          backgroundColor: "white",
          borderRadius: 10,
        }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          padding: 12,
          marginBottom: 20,
          backgroundColor: "white",
          borderRadius: 10,
        }}
      />

      <Button
        title="Cadastrar"
        onPress={() =>
          alert("Cadastro realizado com sucesso!")
        }
      />

      <View style={{ marginTop: 10 }}>
        <Button
          title="Voltar"
          onPress={() => router.back()}
        />
      </View>
    </View>
  );
}