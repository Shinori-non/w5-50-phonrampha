import {View,Text,TextInput,TouchableOpacity,StyleSheet } from 'react-native'
import { useState,useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Add(){
    //ประกาศตัวแปร
    const [name,setName] = useState("")
    const [price,setPrice] = useState("")
    const [allSnack,setAllSnack] = useState("")

    useEffect(()=>{
        loadSnack()
    }, [allSnack])

    async function loadSnack(){
        const data = await AsyncStorage.getItem("snack")
        if(data != null){
            setAllSnack(JSON.parse(data))
        }
    }

    async function addSnack() {
        const snack = {
            snackName : name,
            snackPrice : price
        }

        // ทดสอบ
        console.log(snack)

        const newSnack = [...allSnack,snack]
        await AsyncStorage.setItem("snack",JSON.stringify(newSnack))
        setName("")
        setPrice("")

    }

    return(
        <View>
            <Text>เพิ่มข้อมูลของสินค้า {name} | {price} </Text>
            {/* ช่องรับชื่อ */}
            <TextInput style={myStyle.input} value={name} onChangeText={setName} placeholder='กรอกชื่อขนม'/>
            {/* ช่องรับราคา */}
            <TextInput style={myStyle.input} value={price} onChangeText={setPrice} placeholder='กรอกชื่อราคา'/>

            <TouchableOpacity onPress={addSnack} style={myStyle.button} >
                <Text style={myStyle.buttonText} >บันทึก</Text>
            </TouchableOpacity>
        </View>
    )
}

const  myStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
        paddingHorizontal: 25,
        paddingTop: 60
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2D3436',
        marginBottom: 30,
        textAlign: 'center'
    },
    input: {
        backgroundColor: '#FFFFFF',
        height: 50,
        borderRadius: 12,
        paddingHorizontal: 15,
        fontSize: 15,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0'
    },
    button: {
        backgroundColor: '#00B894',
        height: 50,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold'
    }
})