import { View, Text, StyleSheet, Button, Alert, Image, FlatList, StatusBar } from 'react-native';
import React from 'react';
import { TextInput } from 'react-native';
import { TouchableHighlight } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { useState } from 'react';

const onPressLearnMore = () =>
    Alert.alert('Learn More button pressed', 'You can add more functionality here.');

const DATA = [
    {
        id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
        title: 'First Item',
    },
    {
        id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
        title: 'Second Item',
    },
    {
        id: '58694a0f-3da1-471f-bd96-145571e29d72',
        title: 'Third Item',
    },
];

const Item = ({ title }) => (
    <View style={styles.item}>
        <Text style={styles.itemTitle}>{title}</Text>
    </View>
);

export default function CoreCompo() {
    const image = { uri: 'https://legacy.reactjs.org/logo-og.png' };

    const [text, onChangeText] = React.useState('Written text');
    const [inputNumber, onChangeNumber] = React.useState('');

    const [count, setCount] = useState(0);
    const onPress = () => setCount(count + 1);

    return (
        <View>
            <Text style={styles.mainTitle}>ACPT</Text>
            <Image
                style={styles.image1}
                source={require('../assets/image1.png')}
            />
            <FlatList
                data={DATA}
                renderItem={({ item }) => <Item title={item.title} />}
                keyExtractor={item => item.id}
            />
            <TextInput
                style={styles.input}
                onChangeText={onChangeText}
                value={text}
            />
            <TextInput
                style={styles.input}
                onChangeText={onChangeNumber}
                value={inputNumber}
                placeholder="Contact Number"
                keyboardType="numeric"
            />
            <TouchableHighlight onPress={onPress}>
                <View style={styles.button1}>
                    <Text>Touch Here</Text>
                </View>
            </TouchableHighlight>

            <View style={styles.countContainer}>
                <Text>Count: {count}</Text>
            </View>

            <TouchableOpacity style={styles.button2} onPress={onPress}>
                <Text>Press Here</Text>
            </TouchableOpacity>
            
            <Button
                onPress={onPressLearnMore}
                title="Learn More"
                color="#841584"
                accessibilityLabel="Learn more about this purple button"
            />
        </View >
    );
}

const styles = StyleSheet.create({
    mainTitle: {
        color: '#841584',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
        // textAlign: 'center',
    },
    image1: {
        width: 300,
        height: 200,
        marginBottom: 20,
        alignSelf: 'center',
    },
    container: {
        flex: 1,
        marginTop: StatusBar.currentHeight || 0,
    },
    item: {
        backgroundColor: '#f9c2ff',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 16,
    },
    itemTitle: {
        fontSize: 20,
    },
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
    },
    button1: {
        alignItems: 'center',
        backgroundColor: '#DDDDDD',
        padding: 10,
    },
    countContainer: {
        alignItems: 'center',
        padding: 10,
    },
    countText: {
        color: '#FF00FF',
    },
    button2: {
        alignItems: 'center',
        backgroundColor: '#DDDDDD',
        padding: 10,
    },

});

