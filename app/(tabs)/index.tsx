import React from "react";
import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";

const Index = () => {
  return (
    <View
      style={styles.view }>
      <Text>Edit app/index.tsx to edit this screen.</Text>
     
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
view:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
},
link:{
    width: 100,
    height: 25,
    backgroundColor: "coral",
    borderRadius: 8
}
})