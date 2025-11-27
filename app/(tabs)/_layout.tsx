
import { Drawer } from 'expo-router/drawer';

export default function TabsLayout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: 'Home' }} />
      <Drawer.Screen name="profile" options={{ title: 'Profile' }} />
      <Drawer.Screen name='products' options={{title:'products'}}/>
    </Drawer>
  );
}
