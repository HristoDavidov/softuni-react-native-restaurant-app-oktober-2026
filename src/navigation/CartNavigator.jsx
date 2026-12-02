import { createNativeStackNavigator } from "@react-navigation/stack";

export default function CartNavigator() {

    const Stack = createNativeStackNavigator();

    return(

        <Stack.Navigator>
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Cart" }} />
        </Stack.Navigator>

    );
}