import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import CountryPicker from 'react-native-country-picker-modal';

const AddNumber = () => {
  const router = useRouter();

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<any>('NG');
  const [callingCode, setCallingCode] = useState<string>('234');

  const handleSubmit = () => {
    // Validation
    if (!phoneNumber) {
      Alert.alert("Error", "Please enter your phone number");
      return;
    }

    // Optional: minimal length check
    if (phoneNumber.length < 6) {
      Alert.alert("Error", "Please enter a valid phone number");
      return;
    }

    router.push("/(auth)/(screen)/(ResetPassword)/ResetForm");
    console.log("Phone Number:", `+${callingCode}${phoneNumber}`);
  };

  return (
    <View className='flex-1 justify-center items-center h-full bg-[#D9D9D9]'>
      <View className='bg-white w-[330px] rounded-[16px] px-[14px] pt-[45px] pb-[120px] gap-6 mb-[50px]'>
        <View className='items-center mb-10'>
          <Text className='text-2xl font-bold mb-4'>Reset Password</Text>
          <Text className='text-base text-gray-400'>
            Already have an account? <Text className='text-primary underline'><Link href={"/(auth)/(screen)/(signIn)/Signin"}>Sign in</Link></Text> here
          </Text>
        </View>

        <View className="flex gap-3 mb-6">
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
              className="flex-1 py-5 pl-1 placeholder:text-gray-400"
              keyboardType="phone-pad"
              onChangeText={setPhoneNumber}
              value={phoneNumber}
            />
          </View>
        </View>

        <TouchableOpacity
          className="bg-primary rounded-md py-[20px] justify-center items-center mb-4"
          onPress={handleSubmit}
        >
          <Text className="text-black font-medium text-[16px]">Reset</Text>
        </TouchableOpacity>

        <View className='items-center'>
          <Text><Link href={"/(auth)/(screen)/(signIn)/Signin"} className='text-primary'>Sign In</Link></Text>
        </View>
      </View>
    </View>
  );
};

export default AddNumber;

const styles = StyleSheet.create({});
