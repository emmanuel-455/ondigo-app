import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const BalanceCard = () => {
  return (
    <ImageBackground source={require("@/assets/stats.png")} className='w-[100%] h-[164px] bg-contain rounded-[12px]'>

    </ImageBackground>
  )
}

export default BalanceCard

const styles = StyleSheet.create({})