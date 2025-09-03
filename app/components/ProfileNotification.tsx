import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ProfileNotification = () => {
  return (
    <View className='flex flex-col mb-[30px] gap-[30px]'>
      <View>
        <View className='flex flex-row justify-between'>
        <View className='flex gap-[9px] flex-row items-center'>
        <Image source={require("@/assets/icons/profilePic.png")} className='w-[36px] h-[36px]'/>
        <Image source={require("@/assets/icons/profileLogo.png")} className='w-[80px] h-[25px]'/>
      </View>
      <View className='bg-[#E8E8E8] w-[38px] flex justify-center rounded-full items-center'>
        <Image source={require("@/assets/icons/notifications.png")} className='w-[14px] h-[18px]'/>
      </View>
      </View>
      </View>

      <View className='flex flex-col gap-[5px]'>
        <Text className='text-base'>Hello BRYAN, welcome back</Text>
        <Text className='text-secondary'>16 October, 2024</Text>
      </View>
    </View>
  )
}

export default ProfileNotification

const styles = StyleSheet.create({})