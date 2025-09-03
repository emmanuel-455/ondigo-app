import { Image, Text, View } from 'react-native'
import React from 'react'

const SuccessScreen = () => {
  return (
    <View className='flex-1 justify-center items-center bg-white'>
      <View className='flex gap-[16px]'>
        <Image 
            source = {require('../../assets/congrats-icon.png')}
            className="w-[106px] h-[104px] mb-5 mx-auto mt-20"
        />
        <Text className='text-4xl font-medium text-primary text-center mb-3'>Congratulations!</Text>
        <Text className='text-base text-gray-500 text-center mb-20 px-10'>You are all set!</Text>
      </View>
    </View>
  )
}

export default SuccessScreen
