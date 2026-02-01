import React from 'react';
import {View,Text,Button,StyleSheet}from 'react-native';
const DetailsScreen =({route,navigation})=>{
    const{userName,apiUser}=route.params ||{};

    return(
        <View style ={styles.container}>
        <Text style={styles.title}>Details Screen </Text>
        <Text>Name from Home :{userName}</Text>

            {apiUser &&(
                <>
                <Text>API Name :{apiUser.name}</Text>
                <Text>Email:{apiUser.email}</Text>
                </>
            )}
            <Button
            title="Go BAck"
onPress={()=>navigation.goBack()}
/>
</View>
);
};
const styles=StyleSheet.create(
    {
        container:{
            flex:1,
            padding:20,
            justifyCOntent:center,
        },
        title:{
            fontSize:30,
            fontWeight:bold,
            marginBottom:10,
        }
    }
)





