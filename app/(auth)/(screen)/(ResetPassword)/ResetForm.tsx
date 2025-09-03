import { StyleSheet, Text, TextInput, TouchableOpacity, View, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import CountryPicker from 'react-native-country-picker-modal';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ResetForm = () => {
  const router = useRouter();

  const [countryCode, setCountryCode] = useState<any>('NG');
  const [callingCode, setCallingCode] = useState<string>('234');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const handleSubmit = () => {
    if (!otp) return Alert.alert("Error", "Please enter OTP");
    if (!phoneNumber || phoneNumber.length < 6) return Alert.alert("Error", "Please enter a valid phone number");

    const uppercasePattern = /[A-Z]/;
    const specialCharPattern = /[!@#$%^&*(),.?":{}|<>]/;

    if (!password) return Alert.alert("Error", "Please enter a password");
    if (!uppercasePattern.test(password)) return Alert.alert("Error", "Password must contain at least one uppercase letter");
    if (!specialCharPattern.test(password)) return Alert.alert("Error", "Password must contain at least one special character");
    if (password !== confirmPassword) return Alert.alert("Error", "Passwords do not match");

    router.push("/(auth)/SuccessScreen");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} className="flex-1">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100%",
          paddingBottom: 140,
        }}
        keyboardShouldPersistTaps="handled"
        className="bg-[#D9D9D9]"
      >
        <View className="bg-white w-[330px] rounded-[16px] px-[14px] py-[33px] mt-[70px] gap-4">
          <View className="items-center mb-7">
            <Text className="text-2xl font-bold mb-4">Reset Password</Text>
            <Text className="text-base text-gray-400">
              Already have an account? <Text className="text-primary"><Link href={"/(auth)/(screen)/(signup)/Signup"}>Sign in</Link></Text> here
            </Text>
          </View>

          {/* OTP Input */}
          <View className="flex flex-col gap-2">
            <Text className="text-base font-bold">OTP</Text>
            <TextInput
              placeholder="077123"
              className="border border-gray-200 text-base rounded-md py-[14px] px-3"
              keyboardType="phone-pad"
              onChangeText={setOtp}
              value={otp}
            />
          </View>

          {/* Phone Number */}
          <View className="flex flex-col gap-2">
            <Text className="text-base font-bold">Phone Number</Text>
            <View className="flex-row items-center space-x-2 border border-gray-200 rounded-md px-3">
              <CountryPicker
                countryCode={countryCode}
                withCallingCode
                withFlag
                withFilter
                onSelect={(country) => {
                  setCountryCode(country.cca2);
                  setCallingCode(country.callingCode[0]);
                }}
              />
              <Text className="text-base">+{callingCode}</Text>
              <TextInput
                placeholder="Your Phone Number"
                className="flex-1 py-5 pl-1"
                keyboardType="phone-pad"
                onChangeText={setPhoneNumber}
                value={phoneNumber}
              />
            </View>
          </View>

          {/* Password */}
          <View className="flex flex-col gap-2 relative">
            <Text className="text-base font-bold mb-2">Password</Text>
            <View className="relative">
              <TextInput
                placeholder="Enter Password"
                className="border border-gray-200 text-base rounded-md py-[14px] px-3 pr-10"
                secureTextEntry={!showPassword}
                onChangeText={setPassword}
                value={password}
              />
              <TouchableOpacity
                className="absolute right-3 top-4"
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

          {/* Confirm Password */}
          <View className="flex flex-col gap-2 relative">
            <Text className="text-base font-bold mb-2">Confirm Password</Text>
            <View className="relative">
              <TextInput
                placeholder="Retype Password"
                className="border border-gray-200 text-base rounded-md py-[14px] px-3 pr-10"
                secureTextEntry={!showConfirmPassword}
                onChangeText={setConfirmPassword}
                value={confirmPassword}
              />
              <TouchableOpacity
                className="absolute right-3 top-4"
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <MaterialCommunityIcons
                  name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                  size={20}
                  color="#FDB523"
                />
              </TouchableOpacity>
            </View>
          </View>

          <View className="w-[90%]">
            <Text className="text-gray-500 text-base">
              Password must contain at least one uppercase letter
            </Text>
            <Text className="text-gray-500 text-base">
              Password must contain at least one special character
            </Text>
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            className="bg-primary rounded-md py-[20px] justify-center items-center mb-4"
            onPress={handleSubmit}
          >
            <Text className="text-black font-medium text-[16px]">Reset</Text>
          </TouchableOpacity>

          <View className="items-center">
            <Text>Already have an account? <Link href={"/(auth)/(screen)/(signIn)/Signin"} className="text-primary">Sign In</Link></Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ResetForm;

const styles = StyleSheet.create({});
