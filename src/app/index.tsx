import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Alert,
  ScrollView,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  

  const handleSignIn = () => {
    if (!username.trim() || !password) {
      Alert.alert("Missing information", "Enter your username and password.");
      return;
    }

    router.replace({
        pathname:"/home",
        parmas: {username: username.trim()},
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFDD04" />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View pointerEvents="none" style={styles.decorations}>
          <Text style={styles.dollarOne}>$</Text>
          <Text style={styles.dollarTwo}>$</Text>
          <Text style={styles.dollarThree}>$</Text>
        </View>

        <View style={styles.logoContainer}>
          <Text style={styles.logo}>GREED</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Username:</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Enter username"
            placeholderTextColor="#8C8173"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={[styles.label, styles.passwordLabel]}>
            Password:
          </Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            placeholderTextColor="#8C8173"
            secureTextEntry
          />

          <Pressable
            style={styles.signInButton}
            onPress={handleSignIn}
          >
            <Text style={styles.signInText}>Sign In</Text>
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert("Create account", "We'll build this screen next.")
            }
          >
            <Text style={styles.link}>Make an Account</Text>
          </Pressable>

          <Pressable
            onPress={() =>
              Alert.alert("Password help", "We'll build password recovery next.")
            }
          >
            <Text style={styles.link}>Forgot something?</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFDD04",
  },
  container: {
    flexGrow: 1,
    minHeight: 820,
    paddingHorizontal: 34,
    paddingBottom: 30,
  },
  decorations: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  dollarOne: {
    position: "absolute",
    right: 55,
    top: -10,
    fontSize: 300,
    color: "#FFFCE8",
    opacity: 0.9,
  },
  dollarTwo: {
    position: "absolute",
    left: 120,
    top: 50,
    fontSize: 300,
    color: "#FFFCE8",
    opacity: 0.9,
  },
  dollarThree: {
    position: "absolute",
    left: -25,
    top: 135,
    fontSize: 300,
    color: "#FFFCE8",
    opacity: 0.9,
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 400,
    marginBottom: 55,
  },
  logo: {
    right: -100,
    top: 20,
    color: "#4C4135",
    fontSize: 70,
    fontWeight: "900",
    letterSpacing: 2,
  },
  form: {
    width: "100%",
  },
  label: {
    color: "#4C4135",
    fontSize: 20,
    marginBottom: 8,
  },
  passwordLabel: {
    marginTop: 20,
  },
  input: {
    height: 51,
    borderRadius: 30,
    paddingHorizontal: 20,
    backgroundColor: "rgba(255,252,232,0.85)",
    color: "#4C4135",
    fontSize: 17,
  },
  signInButton: {
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4C4135",
    width: 141,
    height: 51,
    borderRadius: 30,
    marginTop: 28,
    marginBottom: 22,
  },
  signInText: {
    color: "#FFFCE8",
    fontSize: 20,
  },
  link: {
    color: "#D95369",
    fontSize: 16,
    textDecorationLine: "underline",
    textAlign: "center",
    marginBottom: 10,
  },
});
