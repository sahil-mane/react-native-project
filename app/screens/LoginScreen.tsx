import React, { useState } from "react";
import { Dimensions, Pressable, Text, TextInput, View } from "react-native";
import { useAuth } from "../context/AuthContext";
import apiClient from "../utils/apiClient.js";
 
const LoginScreen = () => {
	const { width, height } = Dimensions.get("window");
	const [username, setUsername] = useState("")
	const [password, setPassword] = useState("")
	const { setToken } = useAuth()

	const handleLogin = async() => {
		const res = await apiClient.post("")
	}

	return (
		<>``
			<View style={{ borderWidth: 2, flex: 1, borderColor: "red", backgroundColor: "pink", display: "flex", justifyContent: "center", padding: 10 }}>

				<View style={{ display: "flex", marginHorizontal: 30, marginBottom: 50 }}>
					<Text style={{ fontSize: 24, color: "white", alignSelf: 'flex-start' }}>
						username
					</Text>
					<TextInput 
						value={username}
						onChangeText={setUsername}
						style={{ borderBottomWidth: 1, borderColor: "white", width: "100%", height: 50, paddingHorizontal: 10, fontSize: 20, fontWeight: 500 }} 
					/>
				</View>
				<View style={{ display: "flex", marginHorizontal: 30 }}>
					<Text style={{ fontSize: 24, color: "white", alignSelf: 'flex-start' }}>
						password
					</Text>
					<TextInput 
						value={password}
						onChangeText={setPassword}
						secureTextEntry
						style={{ borderBottomWidth: 1, borderColor: "white", width: "100%", height: 50, paddingHorizontal: 10, fontSize: 20, fontWeight: 500 }} 
					/>
				</View>
				<Pressable
					onPress={handleLogin}
					style={({ pressed }) => ({
						backgroundColor: pressed ? "darkblue" : "blue",
						padding: 15,
						borderRadius: 10,
						alignItems: "center",
						marginHorizontal: 30,
						marginTop:20
					})}
				>
					<Text style={{ color: "white", fontSize: 18 }}>
						Login
					</Text>
				</Pressable>
			</View>
		</>
	)
};

export default LoginScreen;
