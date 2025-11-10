import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    container: {
        flexDirection : 'column',
        borderRadius: 15,
        backgroundColor: '#37474f',
        padding: 10,

    },
    input : {
        color: '#ffffffff',
        padding: 10,
        paddingTop: 5, 
        marginBottom: 10,
        fontSize: 16,
        height: 40,
        marginTop: 10,
    },
    button : {
        borderRadius: 5,
        height: 40,
        marginLeft: 10,
        marginRight: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    buttonText : {
        color: '#ffffff',
    },
    separator: {
        height: 1,
        backgroundColor: '#808080', 
        marginVertical: 10, 
        marginTop: -5,
        },
});