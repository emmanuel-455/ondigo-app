import { useRouter } from "expo-router";
import React, { useRef, useState, useEffect } from "react";
import { View, TextInput, Keyboard, Text, TouchableOpacity } from "react-native";

export default function OneTimePassword() {
  const router = useRouter();

  const [userNumber] = useState<string>("+2347041162691");
  const length = 4;
  const [otp, setOtp] = useState<string[]>(Array(length).fill(""));
  const [timer, setTimer] = useState<number>(59);
  const inputs = useRef<Array<TextInput | null>>([]);

  // Mask phone number like +23470******91
  const maskPhoneNumber = (number: string) => {
    if (number.length > 6) {
      const firstPart = number.slice(0, 6);
      const lastPart = number.slice(-2);
      return `${firstPart}******${lastPart}`;
    }
    return number;
  };

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  // Handle input change
  const handleChange = (text: string, index: number) => {
    if (/^\d*$/.test(text)) {
      const newOtp = [...otp];
      newOtp[index] = text;
      setOtp(newOtp);

      if (text && index < length - 1) {
        inputs.current[index + 1]?.focus();
      }
      if (index === length - 1 && text) {
        Keyboard.dismiss();
      }
    }
  };

  // Handle backspace
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  // Handle submit
  const handleSubmit = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length === length) {
      console.log("Entered OTP:", enteredOtp);
      router.push("/(auth)/SuccessScreen");
    } else {
      alert("Please enter complete OTP");
    }
  };

  // Handle resend
  const handleResend = () => {
    if (timer === 0) {
      setOtp(Array(length).fill(""));
      setTimer(59);
      console.log("Resend OTP triggered");
    }
  };

  return (
    <View className="flex-1 justify-center items-center h-full bg-[#D9D9D9]">
      <View className="bg-white flex flex-col w-[330px] rounded-[16px] px-[14px] pt-[63px] pb-[60px] my-[95px] gap-[30px] items-center">
        {/* Title */}
        <View className="items-center gap-3">
          <Text className="w-[200px] text-center text-2xl font-bold mb-2">
            Please enter the one time password
          </Text>
          <Text className="text-base text-gray-500">
            Sent to {maskPhoneNumber(userNumber)}
          </Text>
        </View>

        {/* OTP Inputs */}
        <View className="flex-row justify-between w-full px-6">
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputs.current[index] = ref; }}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="numeric"
              maxLength={1}
              className="w-[55px] h-[64px] border border-gray-300 text-center text-lg rounded-lg bg-white"
            />
          ))}
        </View>

        {/* Validate Button */}
        <TouchableOpacity
          className={`w-full items-center px-6 py-[20px] rounded-lg ${
            otp.join("").length === length ? "bg-primary" : "bg-gray-400"
          }`}
          onPress={handleSubmit}
          disabled={otp.join("").length !== length}
        >
          <Text className="text-black text-base font-medium">Validate</Text>
        </TouchableOpacity>

        {/* Resend OTP */}
        <Text
          className={`text-base ${
            timer === 0 ? "text-primary underline" : "text-gray-500"
          }`}
          onPress={handleResend}
        >
          {timer === 0 ? "Resend" : `Resend in (${timer}s)`}
        </Text>
      </View>
    </View>
  );
}
