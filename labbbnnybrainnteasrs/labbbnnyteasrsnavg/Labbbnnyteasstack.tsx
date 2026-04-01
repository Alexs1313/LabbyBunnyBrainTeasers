// STACK NAVIGATION

import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';

import Labbbnnyteasrstab from '../../Labbbnnyteasrstab';
import Labbbnnyteasrloder from '../labbbnnyteasrcmpntts/Labbbnnyteasrloder';
import Labbbnnyteasonbrd from '../labbbnnyteasrsscrn/Labbbnnyteasonbrd';
import Labbbnnyteasrriddlqiz from '../labbbnnyteasrsscrn/Labbbnnyteasrriddlqiz';
import Labbbnnyteastorydet from '../labbbnnyteasrsscrn/Labbbnnyteastorydet';
import Labbbnnyteasrattentgam from '../labbbnnyteasrsscrn/Labbbnnyteasrattentgam';

const Stack = createStackNavigator();

const Labbbnnyteasstack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Labbbnnyteasrloder" component={Labbbnnyteasrloder} />
      <Stack.Screen name="Labbbnnyteasonbrd" component={Labbbnnyteasonbrd} />
      <Stack.Screen name="Labbbnnyteasrstab" component={Labbbnnyteasrstab} />
      <Stack.Screen
        name="Labbbnnyteasrriddlqiz"
        component={Labbbnnyteasrriddlqiz}
      />
      <Stack.Screen
        name="Labbbnnyteastorydet"
        component={Labbbnnyteastorydet}
      />
      <Stack.Screen
        name="Labbbnnyteasrattentgam"
        component={Labbbnnyteasrattentgam}
      />
    </Stack.Navigator>
  );
};

export default Labbbnnyteasstack;
