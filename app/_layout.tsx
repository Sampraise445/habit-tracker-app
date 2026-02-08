import { AuthProvider } from "@/lib/auth-context";
import { useRouter, Stack  } from "expo-router";
import {useEffect} from "react";
import React from 'react';
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";


function RouterGuard({ children}: { children: React.ReactNode }) {

  const router = useRouter()
  const isAuth =  false

    useEffect(() => {
  if (!isAuth) {
    // Delay navigation until after the first render
    const timeout = setTimeout(() => {
      router.replace("/auth");
    }, 0);

    return () => clearTimeout(timeout);
  }
}, [isAuth, router]);

  return <>{children}</>
}


export default function RootLayout() {
  return(
    <AuthProvider>
      <PaperProvider>
        <SafeAreaProvider>
    <RouterGuard>
    <Stack>
      <Stack.Screen  name="(tabs)" options={{ headerShown: false}}/>
       </Stack>
       </RouterGuard>
       </SafeAreaProvider>
       </PaperProvider>
       </AuthProvider>
  )
}
