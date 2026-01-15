
import React from "react";
import { useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform, View, StyleSheet } from "react-native";
import { TextInput, Text, Button, useTheme} from "react-native-paper";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";

const AuthScreen = () => {
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("")
const [password, setPassword] = useState<string>("")
const [error, setError] = useState<string | null>("")

const theme = useTheme()
const router = useRouter()

const {signIn, signUp} = useAuth()

  const handleAuth = async () => {
if (!email || !password) {
setError("please fill in all fields")
return
} 

if(password.length < 6) {
  setError("password must be at least 6 character long.")
  return
}

setError(null);

if (isSignUp) {
 const error = await signUp(email, password)
 if (error) {
  setError(error)
  return
 }
} else {
 const error = await signIn(email, password)
 if (error) {
  setError(error)
  return;
 }

 router.replace("/")
}
     


  }

  const handleSwitchMode = () => {
    setIsSignUp((prev) => !prev);
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}>

      <View style={styles.content}>
        <Text style={styles.title} variant="headlineMedium"> {isSignUp ? "Create Account" : "welcome back"} </Text>
        <TextInput
          label="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="examplelog@gmaile.com"
          mode="outlined"
          value={email}
          style={styles.input}
          onChangeText={setEmail}
        />

        <TextInput
        style={styles.input}
          label="password"
          autoCapitalize="none"
          placeholder="your password"
          mode="outlined"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        {error && (
          <Text style={{color: theme.colors.error}}>{error}</Text>
        )}

        <Button mode="contained" style={styles.button} onPress={handleAuth}>{isSignUp ? "Sign in" : "Sign Up"}</Button>
        <Button mode="text" onPress={handleSwitchMode} style={styles.switchModeButton}>
          {isSignUp
            ? "Already have an accout? Sign in"
            : "Dont have an account? Sign Up"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: "center"
  },
  title: {
    textAlign: "center",
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8
  },
   switchModeButton: {

   }
});

export default AuthScreen;
