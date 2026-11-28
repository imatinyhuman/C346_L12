import React from 'react';
import {View, Text, Image, SectionList, TouchableOpacity, Button, StyleSheet, Alert} from 'react-native';
import {datasource} from './Data';

const Home = ({navigation}) => {

  const renderItem = ({item, index, section}) => {
    return (
        <TouchableOpacity
            style={styles.pokemonItem}
            onPress={() => {navigation.navigate("Edit", {
              key: item.key,
              name: item.name,
              index: index,
              type: section.title
            });
            }}
        >

          <Text style={styles.pokemonName}>
            {item.name}
          </Text>

          <Image
              source={{
                uri: `https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_${item.key}-2x.png`
              }}
              style={styles.picture}
          />
        </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({section}) => {
    return (
        <Text
            style={[
              styles.header,
              {backgroundColor: section.color}
            ]}
        >
          {section.icon} {section.title}
        </Text>
    );
  };

  return (
      <View style={styles.container}>

        <Button
            title="Add Pokemon"
            onPress={() => navigation.navigate("Add")}
        />

        <SectionList
            sections={datasource}
            renderItem={renderItem}
            renderSectionHeader={renderSectionHeader}
        />

      </View>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 10,
    paddingTop: 40,
  },

  header: {
    borderColor: 'black',
    borderWidth: 1,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
    paddingVertical: 5,
    marginTop: 10,
  },

  pokemonItem: {
    backgroundColor: '#E8E8FF',
    padding: 10,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: 'black',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  pokemonName: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 10,
  },

  picture: {
    width: 120,
    height: 165,
    borderRadius: 5,
  },

});

export default Home;
