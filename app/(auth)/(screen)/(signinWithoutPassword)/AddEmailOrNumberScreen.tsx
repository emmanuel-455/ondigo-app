import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';

const Signin = () => {
  const router = useRouter();
  const [identifier, setIdentifier] = useState<string>(""); // email or phone

  const handleSubmit = () => {
    // Basic validation
    if (!identifier.trim()) {
      Alert.alert("Error", "Please enter your email or phone number");
      return;
    }

    // Navigate to password screen with the identifier
    router.push({
      pathname: "/(auth)/(screen)/(signinWithoutPassword)/CreatePasswordScreen",
      params: { identifier },
    });
  };

  return (
    <View className="flex-1 justify-center items-center h-full bg-[#D9D9D9]">
      <View className="bg-white flex flex-col w-[330px] rounded-[16px] px-[14px] pt-[63px] pb-[120px] my-[95px] gap-[30px] items-center">
        
        {/* Header */}
        <View className="items-center mb-5">
          <Text className="w-[200px] text-center text-2xl font-bold mb-4">
            Sign In
          </Text>
          <Text className="text-base text-gray-400">
            Don’t have an account?{" "}
            <Link href={"/(auth)/(screen)/(signup)/Signup"} className="text-primary">
              Sign up
            </Link> here
          </Text>
        </View>

        {/* Email or Phone Input */}
        <View className="w-full">
          <TextInput
            placeholder="Your Email Address or Phone Number"
            className="border placeholder:text-gray-400 border-gray-200 text-[14px] rounded-md pt-[16px] pb-[18px] px-3"
            value={identifier}
            onChangeText={setIdentifier}
          />
        </View>

        {/* Continue Button */}
        <View className="w-full">
          <TouchableOpacity
            className="bg-primary rounded-md py-[20px] justify-center items-center"
            onPress={handleSubmit}
          >
            <Text className="text-black font-medium text-[16px]">Continue</Text>
          </TouchableOpacity>
          <Text className="text-base text-primary text-center mt-4">
            Forgot Password?
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Signin;

const styles = StyleSheet.create({});
