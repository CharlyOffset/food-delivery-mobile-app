import { StyleSheet, Text, View, Button } from 'react-native'
import React from 'react'
import { router } from 'expo-router'


const Signup = () => {
  return (
    <View>
      <Text>Signup</Text>
      <Button title="Sign Up" onPress={() => router.push("/sign-in")}/>
    </View>
  )
}

export default Signup

const styles = StyleSheet.create({})