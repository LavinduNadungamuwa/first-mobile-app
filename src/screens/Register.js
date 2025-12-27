import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import React from 'react';

export default function Register() {
    const [username, onChangeUsername] = React.useState('');
    const [password, onChangePassword] = React.useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register</Text>

            <TextInput
                style={styles.input}
                onChangeText={onChangeUsername}
                value={username}
                placeholder="Username"
                secureTextEntry
            />

            <TextInput
                style={styles.input}
                onChangeText={onChangePassword}
                value={password}
                placeholder="Password"
                secureTextEntry
            />

            <TextInput
                style={styles.input}
                onChangeText={onChangePassword}
                value={password}
                placeholder="Re-enter Password"
                secureTextEntry
            />
            <View style={styles.buttonContainer}>
                <Button
                    title="Register"
                    color="#841584"
                    onPress={() => Alert.alert('Login button pressed')}
                />
            </View>

            {/* <Link to="/register"> */}
            <Text style={styles.link}>Already have an account? Login</Text>
            {/* </Link> */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgb(248, 217, 227)',
    },
    title: {
        color: '#841584',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 40,
        width: '80%',
        margin: 12,
        borderWidth: 1,
        borderRadius: 12,
        padding: 10,
    },
    buttonContainer: {
        width: '30%',
        marginTop: 20,
        marginBottom: 12,
    },
    link: {
        color: '#841584',
        marginTop: 15,
        textDecorationLine: 'underline',
    },
});