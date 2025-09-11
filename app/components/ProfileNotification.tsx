import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { Redirect } from "expo-router";

const ProfileNotification = () => {
  const handleClick = () => {
    <Redirect href="/(auth)/signin" />
  } 
  return (
    <View className="flex flex-col mb-[30px] gap-[30px]">
      {/* Top row: Profile + Notification */}
      <View className="flex flex-row justify-between items-center">
        {/* Left side: Profile pressable */}
        <Pressable onPress={() => {handleClick}} className="flex flex-row items-center gap-[9px]">
          <Image
            source={require("@/assets/icons/profilePic.png")}
            className="w-[36px] h-[36px]"
          />
          <Image
            source={require("@/assets/icons/profileLogo.png")}
            className="w-[80px] h-[25px]"
          />
        </Pressable>

        {/* Right side: Notification */}
        <View className="bg-[#E8E8E8] w-[38px] h-[38px] flex justify-center items-center rounded-full">
          <Image
            source={require("@/assets/icons/notifications.png")}
            className="w-[14px] h-[18px]"
          />
        </View>
      </View>

      {/* Greeting */}
      <View className="flex flex-col gap-[5px]">
        <Text className="text-base">Hello BRYAN, welcome back</Text>
        <Text className="text-secondary">16 October, 2024</Text>
      </View>
    </View>
  );
};

export default ProfileNotification;

const styles = StyleSheet.create({});
