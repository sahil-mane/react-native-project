import React from "react";
import { Dimensions, Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native"

const HomeScreen = () => {
	const { width, height } = Dimensions.get("window");

	const Navigation = useNavigation<any>() 
	
	return (
		<View style={{flex:1,backgroundColor:"yellow",padding:16,paddingTop:100}}>
			{/* <Text style={{color:"black"}}>home Screen</Text> */}
			<View style={{backgroundColor:"pink",height:200,padding:10,borderRadius:10}}>
				<View style={{borderWidth:1,flex:1}}>
				<Text>Stat 1</Text>
				<View style={{flexDirection:"row",flex:1}}>	
				<View style={{height:20,width:"80%",backgroundColor:"red",borderBottomLeftRadius:10,borderTopLeftRadius:10}}></View>
				<View style={{height:20,flex:1,backgroundColor:"orange",borderBottomRightRadius:10,borderTopRightRadius:10}}></View>
				</View>
				</View>
				<View style={{flexDirection:"row",flex:1}}>
				<View style={{height:20,flex:1,backgroundColor:"red",borderBottomLeftRadius:10,borderTopLeftRadius:10}}></View>
				<View style={{height:20,flex:1,backgroundColor:"orange",borderBottomRightRadius:10,borderTopRightRadius:10}}></View>
				</View>
				<View style={{flexDirection:"row",flex:1}}>
				<View style={{height:20,flex:1,backgroundColor:"red",borderBottomLeftRadius:10,borderTopLeftRadius:10}}></View>
				<View style={{height:20,flex:1,backgroundColor:"orange",borderBottomRightRadius:10,borderTopRightRadius:10}}></View>
				</View>
			</View>
			<Pressable onPress={()=>Navigation.navigate("details")}>
				<Text>Button</Text>
			</Pressable>
		</View>
	)
};

export default HomeScreen;
