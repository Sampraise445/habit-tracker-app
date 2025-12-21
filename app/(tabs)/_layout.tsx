import { Tabs } from "expo-router"
import React from "react"
import FontAwesome from '@expo/vector-icons/FontAwesome';
import AntDesign from '@expo/vector-icons/AntDesign';
import Entypo from '@expo/vector-icons/Entypo';


const TabsLayout = () => {
  return(
<Tabs screenOptions={{tabBarActiveTintColor: "coral"}}>

<Tabs.Screen name="index" options={{title: 'Home',
tabBarIcon: ({color, focused}) => {
  return focused ? (
  <FontAwesome name="home" size={24} color={color} />
  ) : (
    <AntDesign name="home" size={24} color="black" />
  );
},
}
} />

<Tabs.Screen name="login" options={{title:"Login",
  tabBarIcon: ({color, focused}) => {
    return focused ? (<Entypo name="link" size={24} color={color} />

    ): (<AntDesign name="link" size={24} color="black" />)

  },
}}/>

</Tabs> 
  )
}

export default TabsLayout