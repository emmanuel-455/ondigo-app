import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SignInPassword = () => {
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleSubmit = () => {
    if (!password) {
      Alert.alert("Error", "Please enter your password");
      return;
    }

    // Placeholder for backend login
    console.log("Entered password:", password);

    // Navigate to next page or show success
    // e.g., router.push("/(auth)/SuccessScreen");
  };

  return (
    <View className="flex-1 justify-center items-center h-full bg-[#D9D9D9]">
      <View className="bg-white flex flex-col w-[330px] rounded-[16px] px-[14px] pt-[63px] pb-[120px] my-[95px] gap-[30px] items-center">
        <View className="items-center mb-5">
          <Text className="w-[200px] text-center text-2xl font-bold mb-4">
            Sign In
          </Text>
          <Text className="text-sm text-gray-400">
            Don’t have an account? <Link href={"/(auth)/signup"} className='text-primary'>Sign up</Link> here
          </Text>
        </View>

        {/* Password Input with Eye Icon */}
        <View className='gap-2 mb-4 w-full relative'>
          <Text className='text-base font-bold mb-2'>Password</Text>
          <View className='relative'>
            <TextInput
              placeholder='******************'
              className='border placeholder:text-gray-400 border-gray-200 text-base rounded-md py-[14px] px-3 pr-10'
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              className='absolute right-3 top-4'
              onPress={() => setShowPassword(!showPassword)}
            >
              <MaterialCommunityIcons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#FDB523"
              />
            </TouchableOpacity>
          </View>
        </View>

        <View className="w-full">
          <TouchableOpacity
            className="bg-primary rounded-md py-[20px] justify-center items-center"
            onPress={handleSubmit}
          >
            <Text className="text-black font-medium text-[16px]">Login</Text>
          </TouchableOpacity>

          <Link href={"/(auth)/signin_reset_password"} className="text-base text-primary text-center mt-4">
                      Forgot Password?
        </Link>
        </View>
      </View>
    </View>
  );
};

export default SignInPassword;

const styles = StyleSheet.create({});