import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Keyboard,
  TouchableWithoutFeedback
} from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import CountryPicker from 'react-native-country-picker-modal';
import { Checkbox } from 'react-native-paper';

const Signin = () => {
  const router = useRouter();

  const [countryCode, setCountryCode] = useState<any>('NG');
  const [callingCode, setCallingCode] = useState<string>('234');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [isChecked, setIsChecked] = useState<boolean>(false);

  const handleSubmit = () => {
    router.push("/(auth)/(screen)/(signup)/OneTimePassword");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            flexGrow: 1,
            paddingVertical: 40, // so it can scroll properly
            alignItems: 'center'
          }}
          className="bg-[#D9D9D9]"
        >
          <View className='bg-white w-[330px] rounded-[16px] px-[14px] py-[33px] gap-4'>
            <View className='items-center'>
              <Text className='text-2xl font-bold mb-4'>Create Account</Text>
              <Text className='text-base text-gray-500'>
                Already have an account? <Text className='text-primary'><Link href={"/(auth)/(screen)/(signIn)/Signin"}>Sign in</Link></Text> here
              </Text>
            </View>

            <View className='gap-[15px]'>
              {/* First Name */}
              <View className='gap-2 mb-4'>
                <Text className='text-base font-bold mb-2'>First Name</Text>
                <TextInput
                  placeholder='Your First Name'
                  className='border border-gray-200 placeholder:text-base rounded-md py-[14px] px-3'
                  value={firstName}
                  onChangeText={setFirstName}
                />
              </View>

              {/* Last Name */}
              <View className='gap-2 mb-4'>
                <Text className='text-base font-bold mb-2'>Last Name</Text>
                <TextInput
                  placeholder='Your Last Name'
                  className='border border-gray-200 placeholder:text-base rounded-md py-[14px] px-3'
                  value={lastName}
                  onChangeText={setLastName}
                />
              </View>

              {/* Email */}
              <View className='gap-2 mb-4'>
                <Text className='text-base font-bold mb-2'>Email</Text>
                <TextInput
                  placeholder='Your Email'
                  className='border placeholder:text-base border-gray-200 rounded-md py-[14px] px-3'
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              {/* Phone Number */}
              <View className="space-y-2">
                <Text className="text-base mb-4 font-bold">Phone Number</Text>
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
                    className="flex-1 py-5 placeholder:text-base pl-1"
                    keyboardType="phone-pad"
                    onChangeText={setPhoneNumber}
                    value={phoneNumber}
                  />
                </View>
              </View>

              {/* Password */}
              <View className='gap-2 mb-4'>
                <Text className='text-base font-bold mb-2'>Password</Text>
                <TextInput
                  placeholder='Enter Password'
                  className='border placeholder:text-base border-gray-200 rounded-md py-[14px] px-3'
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              {/* Confirm Password */}
              <View className='gap-2 mb-4'>
                <Text className='text-base font-bold mb-2'>Confirm Password</Text>
                <TextInput
                  placeholder='Retype Password'
                  className='border border-gray-200 placeholder:text-base rounded-md py-[14px] px-3'
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
              </View>

              {/* Terms Checkbox */}
              <View className="flex-row items-center space-x-2 mb-4">
                <Checkbox
                  status={isChecked ? 'checked' : 'unchecked'}
                  onPress={() => setIsChecked(!isChecked)}
                  color="#007AFF"
                />
                <Text className="text-base text-gray-500 flex-1">
                  By continuing you agree to the Ondigo{' '}
                  <Text className="text-primary">Terms of Service</Text> and{' '}
                  <Text className="text-primary">Privacy Policy</Text>
                </Text>
              </View>

              {/* Continue Button */}
              <View className='mb-[15px]'>
                <TouchableOpacity
                  className="bg-primary rounded-md py-[20px] justify-center items-center"
                  onPress={handleSubmit}
                >
                  <Text className="text-black font-medium text-[16px]">Continue</Text>
                </TouchableOpacity>
              </View>

              {/* Footer Link */}
              <View className='items-center'>
                <Text className='text-base'>Already registered? <Link href={"/(auth)/(screen)/(signIn)/Signin"} className='text-primary'>Sign In</Link></Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default Signin;

const styles = StyleSheet.create({});
