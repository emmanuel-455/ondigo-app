import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import React, { useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { Checkbox } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CreatePasswordScreen = () => {
  const router = useRouter();

  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);

  const handleSubmit = () => {
    // Validation
    if (!password || !confirmPassword) {
      Alert.alert("Error", "Please fill in both password fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    if (!isChecked) {
      Alert.alert("Error", "You must agree to the Terms of Service and Privacy Policy");
      return;
    }

    router.push("/(auth)/SuccessScreen");
    console.log("Password created:", password);
  };

  return (
    <View className='flex-1 justify-center items-center h-full bg-[#D9D9D9]'>
      <View className='bg-white w-[330px] rounded-[16px] px-[14px] py-[33px] gap-6 my-[95px]'>
        <View className='items-center'>
          <Text className='text-2xl font-bold mb-4'>Create Password</Text>
          <Text className='text-base text-gray-500'>
            Already have an account? <Text className='text-primary'><Link href={"/(auth)/(screen)/(signIn)/Signin"}>Sign in</Link></Text> here
          </Text>
        </View>

        {/* Password */}
        <View className='gap-2 mb-4 relative'>
          <Text className='text-base font-bold mb-2'>Password</Text>
          <View className='relative'>
            <TextInput
              placeholder='Enter Password'
              className='border border-gray-200 text-base rounded-md py-[14px] px-3 pr-10'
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

        {/* Confirm Password */}
        <View className='gap-2 mb-4 relative'>
          <Text className='text-base font-bold mb-2'>Confirm Password</Text>
          <View className='relative'>
            <TextInput
              placeholder='Retype Password'
              className='border border-gray-200 text-base rounded-md py-[14px] px-3 pr-10'
              secureTextEntry={!showConfirmPassword}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <TouchableOpacity
              className='absolute right-3 top-4'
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

        {/* Footer */}
        <View className='items-center'>
          <Text>Already registered? <Link href={"/(auth)/(screen)/(signIn)/Signin"} className='text-primary'>Sign In</Link></Text>
        </View>
      </View>
    </View>
  );
};

export default CreatePasswordScreen;

const styles = StyleSheet.create({});
