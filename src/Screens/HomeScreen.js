import React,{useState} from 'react';
import {
    View,
    Text,
    TextInput,
    Button, 
    StyleSheet
}from 'react-native';

const HomeScreen={{navigation}}=>{
    const [name,setName]=useState('');
    const[userData,setUserData]=useState(null);

const callApi=()=>{
    fetch('https://jsonplaceholder.typicode.com/users/1')
    .then(response=>responses.json())
    .then(data=>{
        setUserData(data);
    }).
    .catch(error=>{
        console..log(error);
    });
}
const goToDetails=()=>{
    navigation.navigate(
        Details_Screen
    )
}
naviagtion.navigate('Details',{
    userName:name,
    apiUser:userData
});
};
return(
    <View style={styles.container}>
        <Text style={styles.title}HomeScreen</Text>
<TextInput
placeholder="Enter your name "
value={name}
onChangeText={text =>setName(text)}
style={styles.input}
/>

<Button
title="Call Api"
onPress={callApi}
/>

{userData &&(
    <Text>API user:{userData.name}</Text>
)}

<Button 
title="Go To Details"
onPress={go Details}
/>
</View>
);
export default HomeScreen;

const styles=StyleSheet.create({
    container:1,
    flex:1,
    padding:20,
},
title:{
    fontSize:22,
    marginBottom:20
},
input:{
    borderWidth:1,
    padding:10,
    marginBottom:15
}
);







