import React from 'react'
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import HomeScreen from '../screens/HomeScreen'
import DetailScreen from '../screens/DetailScreen'

const Stack = createNativeStackNavigator()

const AppNavigator = () => {
	return (
		<Stack.Navigator>
			<Stack.Screen
				name="home"
				component={HomeScreen}
				options={{
					headerShown: false,
				}}
			/>
			<Stack.Screen
				name="details"
				component={DetailScreen}
				options={{
					headerShown: false,
				}}
			/>
		</Stack.Navigator>
	)
}

export default AppNavigator