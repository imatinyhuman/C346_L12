import React, {useState} from 'react';
import {StatusBar, View, Button, Text, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data';

const Add = ({navigation}) => {
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");
    const [type, setType] = useState("Electric");

    return (
        <View style={{marginTop: 40}}>
            <StatusBar/>

            <Text>Pokemon Name:</Text>
            <TextInput
                style={{borderWidth: 1}}
                onChangeText={(text) => setName(text)}/>

            <Text>Pokemon Number:</Text>
            <TextInput
                style={{borderWidth: 1}}
                onChangeText={(text) => setNumber(text)}/>

            <Text>Pokemon Type:</Text>
            <Picker
                selectedValue={type}
                onValueChange={(value) => setType(value)}>
                <Picker.Item label='Electric' value='Electric'/>
                <Picker.Item label='Fire' value='Fire'/>
                <Picker.Item label='Water' value='Water'/>
            </Picker>

            <Button title='Submit'
                    onPress={() => {
                        let item = {key: number, name: name};
                        let indexnum = 0;

                        if (type == "Electric") {
                            indexnum = 0;
                        }
                        else if (type == "Fire") {
                            indexnum = 1;
                        }
                        else if (type == "Water") {
                            indexnum = 2;
                        }

                        datasource[indexnum].data.push(item);
                        navigation.navigate("Home")
                    }
                    }
            />
        </View>
    );
};

export default Add;