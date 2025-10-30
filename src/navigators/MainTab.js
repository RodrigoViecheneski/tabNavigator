import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabAboutScreen from '../pages/TabAboutScreen';
import TabHomeScreen from '../pages/TabHomeScreen';
import TabConfigScreen from '../pages/TabConfigScreen';

import CustomTabBar from '../components/CustomTabBar';  

const Tab = createBottomTabNavigator();

export default () => (
    <Tab.Navigator
        initialRouteName="TabHome"
        tabBar={(props) => <CustomTabBar {...props} />}>
        <Tab.Screen name="TabAbout" component={TabAboutScreen} options={{ tabBarLabel: 'Sobre'}} />
        <Tab.Screen name="TabHome" component={TabHomeScreen} options={{ tabBarLabel: 'Home'}} />
        <Tab.Screen name="TabConfig" component={TabConfigScreen} options={{ tabBarLabel: 'Config'}} />
    </Tab.Navigator>
);