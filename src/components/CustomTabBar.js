import {Text, View, StyleSheet, TouchableHighlight} from 'react-native';

function CustomTabBar({state, descriptors, navigation}) {

return(
    <View style={styles.container}>
        {state.routes.map((route, index) => {
            const options = descriptors[route.key].options;

            let label = route.name;
            if(options.tabBarLabel != undefined){
                label = options.tabBarLabel;
            }else if(options.title != undefined){
                label = options.title;
            }
            const isFocused = state.index === index;

            const handleTabPress = () => {
                navigation.navigate(route.name);
            }
            if(route.name == "TabHome"){
                return(
                    <TouchableHighlight key={index} onPress={handleTabPress} style={styles.middleTab}>
                        <Text style={[styles.label, isFocused?styles.labelFocused:null]}>{label}</Text>
                    </TouchableHighlight>
                );
            } else {
                return(
                    <TouchableHighlight key={index} onPress={handleTabPress} style={styles.tab} underlayColor="transparent">
                        <Text style={[styles.label, isFocused?styles.labelFocused:null]}>{label}</Text>
                    </TouchableHighlight>
                )
            }
        })}
    </View>
);
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#CCC'
    },
    tab: {
        flex: 1,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    label: {
        color: '#FF0000',
        fontSize: 16,
    },
    labelFocused: {
        fontSize: 16,
        color: '#00FF00',
    },
    middleTab: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#0000FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -20,
    },       
});

export default CustomTabBar;