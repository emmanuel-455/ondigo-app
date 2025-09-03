import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { View, TextInput, Keyboard, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from "react-native";

const OTPVerificationScreen = () => {
  const router = useRouter();

  const [userNumber] = useState<string>("+2347012345678");
  const length = 4; // Number of OTP digits
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const inputs = useRef<Array<TextInput | null>>([]); // array of refs

  const handleChange = (text: string, index: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      // Move to next input if there's a value
      if (text && index < length - 1) {
        inputs.current[index + 1]?.focus();
      }

      // Close keyboard when last input is filled
      if (index === length - 1 && text) {
        Keyboard.dismiss();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    router.push("/(auth)/(screen)/(signinWithoutPassword)/CreatePasswordScreen");
    const enteredOtp = otp.join("");
    console.log("Entered OTP:", enteredOtp);
    // Validate OTP with backend here
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100%",
        }}
        keyboardShouldPersistTaps="handled"
        className="bg-[#D9D9D9]"
      >
        <View className="bg-white flex flex-col w-[330px] rounded-[16px] px-[14px] pt-[63px] pb-[120px] my-[95px] gap-[30px] items-center">
          <View className="items-center gap-3">
            <Text className="w-[200px] text-center text-2xl font-bold mb-4">
              Please enter the one time password
            </Text>
            <Text className="text-sm text-gray-500">Sent to {userNumber}</Text>
          </View>

          <View className="flex-row justify-between w-full px-6">
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputs.current[index] = ref;
                }}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="numeric"
                maxLength={1}
                className="w-[55px] h-[64px] border border-gray-300 text-center text-lg rounded-lg bg-white"
              />
            ))}
          </View>

          <TouchableOpacity
            className="bg-primary w-full items-center px-6 py-[20px] rounded-lg"
            onPress={handleSubmit}
          >
            <Text className="text-black text-base font-normal">Validate</Text>
          </TouchableOpacity>

          <Text className="text-sm text-gray-500">
            Didn't get the code? <Text className="underline">Resend</Text>{" "}
            <Text className="text-primary">(0:59)</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default OTPVerificationScreen;
