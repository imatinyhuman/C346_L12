import React, {useState} from 'react';
import {Alert, View, Button, Text, TextInput} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data.js';

const Edit = ({navigation, route}) => {
    const [name, setName] = useState(route.params.name);
    const [number, setNumber] = useState(route.params.key);
    const [type, setType] = useState(route.params.type);

    return (
        <View style={{marginTop: 40}}>
            <Text>Pokemon Name:</Text>
            <TextInput
                value={name}
                style={{borderWidth: 1}}
                onChangeText={(text) => setName(text)}/>

            <Text>Pokemon Number:</Text>
            <TextInput
                value={number}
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

            <View style={{flexDirection: "row"}}>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Save'
                            onPress={() => {
                                let indexnum = 0;
                                let newindexnum = 0;


                                if (route.params.type == "Electric") {
                                    indexnum = 0;
                                }
                                else if (route.params.type == "Fire") {
                                    indexnum = 1;
                                }
                                else if (route.params.type == "Water") {
                                    indexnum = 2;
                                }


                                if (type == "Electric") {
                                    newindexnum = 0;
                                }
                                else if (type == "Fire") {
                                    newindexnum = 1;
                                }
                                else if (type == "Water") {
                                    newindexnum = 2;
                                }


                                if (indexnum == newindexnum) {
                                    datasource[indexnum].data[route.params.index].name = name;
                                    datasource[indexnum].data[route.params.index].key = number;
                                }
                                else {
                                    // Create an updated Pokemon object
                                    let item = {key: number, name: name};

                                    datasource[indexnum].data.splice(route.params.index, 1);
                                    datasource[newindexnum].data.push(item);
                                }

                                navigation.navigate("Home");
                            }}
                    />
                </View>

                <View style={{margin: 10, flex: 1}}>
                    <Button title='Delete'
                            onPress={() => {
                                let indexnum = 0;

                                if (route.params.type == "Electric") {
                                    indexnum = 0;
                                }
                                else if (route.params.type == "Fire") {
                                    indexnum = 1;
                                }
                                else if (route.params.type == "Water") {
                                    indexnum = 2;
                                }

                                Alert.alert("Are you sure?", '',
                                    [{
                                        text: 'Yes', onPress: () => {
                                            datasource[indexnum].data.splice(route.params.index, 1);
                                            navigation.navigate("Home");
                                        }
                                    },
                                        {text: 'No'}])
                            }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;