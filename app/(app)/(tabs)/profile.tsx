import { useAuth, useUser } from "@clerk/clerk-expo";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
const Profile= ()=> {
    const {signOut} = useAuth();
    const user = useUser();

    const handleSignOut = () => {
  Alert.alert("Sign Out", "Are you sure you want to sign out?", [
    {
      text: "Cancel",
      style: "cancel",
    },
    {
      text: "Sign Out",
      style: "destructive",
      onPress: () => signOut(),
    },
  ]);
};

  return (
    <View >
        <Text>Profile</Text>
        <TouchableOpacity onPress={handleSignOut} style={{marginTop:20, padding:10, backgroundColor:"red", borderRadius:5}}>
          <Text>Sign Out</Text>
        </TouchableOpacity>
     
    </View>
  )
}

export default Profile
