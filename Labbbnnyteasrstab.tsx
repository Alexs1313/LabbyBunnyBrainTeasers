// Bottom tab navigator

import LinearGradient from 'react-native-linear-gradient';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React, {useRef} from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
  type ViewStyle,
} from 'react-native';
import Labbbnnyteasrriddl from './labbbnnybrainnteasrs/labbbnnyteasrsscrn/Labbbnnyteasrriddl';
import Labbbnnyteasrsvd from './labbbnnybrainnteasrs/labbbnnyteasrsscrn/Labbbnnyteasrsvd';

import Labbbnnyteastory from './labbbnnybrainnteasrs/labbbnnyteasrsscrn/Labbbnnyteastory';
import Labbbnnyteasrattent from './labbbnnybrainnteasrs/labbbnnyteasrsscrn/Labbbnnyteasrattent';
import Labbbnnyteascollct from './labbbnnybrainnteasrs/labbbnnyteasrsscrn/Labbbnnyteascollct';

const Tab = createBottomTabNavigator();

const AnimatedTabButton = (props: Record<string, unknown>) => {
  const {children, style, onPress, onLongPress, ...rest} = props;
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.88,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
      bounciness: 8,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress as () => void}
      onLongPress={onLongPress as (() => void) | undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[style as ViewStyle, styles.labbbnnyteasrstabutton]}
      {...rest}>
      <Animated.View
        style={[styles.labbbnnyteasrstabuttoninner, {transform: [{scale}]}]}>
        {children as React.ReactNode}
      </Animated.View>
    </Pressable>
  );
};

const OceatrippguiddetabIcon = ({
  focused,
  source,
  label,

  activeTintColor = '#FFFFFF',
}: {
  focused: boolean;
  source: ImageSourcePropType;
  label: string;
  inactiveTintColor?: string;
  activeTintColor?: string;
}) => {
  return (
    <LinearGradient
      colors={focused ? ['#07B98F', '#07B98F'] : ['#014237', '#014237']}
      style={[
        styles.labbbnnyteasrstabiconcircle,
        focused && styles.labbbnnyteasrstabiconcirclefocused,
      ]}>
      <View style={{alignItems: 'center', justifyContent: 'center'}}>
        <Image
          source={source}
          tintColor={focused ? activeTintColor : null}
          style={{width: 26, height: 26}}
        />
        {focused && (
          <Text
            numberOfLines={1}
            style={[styles.labbbnnyteasrstablabel, {color: activeTintColor}]}>
            {label}
          </Text>
        )}
      </View>
    </LinearGradient>
  );
};

const oceatrippguiddetabIconRiddls = ({focused}: {focused: boolean}) => (
  <OceatrippguiddetabIcon
    focused={focused}
    source={require('./assets/iimg/labbbnnyteasrriddlbtm1.png')}
    label="Riddles"
    inactiveTintColor="#ffffff"
  />
);

const oceatrippguiddetabIconSaved = ({focused}: {focused: boolean}) => (
  <OceatrippguiddetabIcon
    focused={focused}
    source={require('./assets/iimg/labbbnnyteasrriddlbtm2.png')}
    label="Saved"
  />
);

const oceatrippguiddetabIconStory = ({focused}: {focused: boolean}) => (
  <OceatrippguiddetabIcon
    focused={focused}
    source={require('./assets/iimg/labbbnnyteasrriddlbtm3.png')}
    label="Story"
  />
);

const oceatrippguiddetabIconGame = ({focused}: {focused: boolean}) => (
  <OceatrippguiddetabIcon
    focused={focused}
    source={require('./assets/iimg/labbbnnyteasrriddlbtm4.png')}
    label="Game"
  />
);

const oceatrippguiddetabIconCollct = ({focused}: {focused: boolean}) => (
  <OceatrippguiddetabIcon
    focused={focused}
    source={require('./assets/iimg/labbbnnyteasrriddlbtm5.png')}
    label="Collection"
  />
);

const oceatrippguiddetabButton = (props: Record<string, unknown>) => (
  <AnimatedTabButton {...props} />
);

const Labbbnnyteasrstab = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: [styles.labbbnnyteasrstabbar],
        tabBarActiveTintColor: '#FFFFFF',
        tabBarButton: oceatrippguiddetabButton,
      }}>
      <Tab.Screen
        name="Labbbnnyteasrriddl"
        component={Labbbnnyteasrriddl}
        options={{
          tabBarIcon: oceatrippguiddetabIconRiddls,
        }}
      />
      <Tab.Screen
        name="Labbbnnyteasrsvd"
        component={Labbbnnyteasrsvd}
        options={{
          tabBarIcon: oceatrippguiddetabIconSaved,
        }}
      />
      <Tab.Screen
        name="Labbbnnyteastory"
        component={Labbbnnyteastory}
        options={{
          tabBarIcon: oceatrippguiddetabIconStory,
        }}
      />
      <Tab.Screen
        name="Labbbnnyteasrattent"
        component={Labbbnnyteasrattent}
        options={{
          tabBarIcon: oceatrippguiddetabIconGame,
        }}
      />
      <Tab.Screen
        name="Labbbnnyteascollct"
        component={Labbbnnyteascollct}
        options={{
          tabBarIcon: oceatrippguiddetabIconCollct,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  labbbnnyteasrstabutton: {
    flex: 1,
  },
  labbbnnyteasrstabuttoninner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  labbbnnyteasrstabiconcircle: {
    width: 55,
    height: 55,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  labbbnnyteasrstablabel: {
    fontSize: 10,
    fontWeight: '400',
    marginTop: 2,
    fontFamily: 'NotoSans-Regular',
  },
  labbbnnyteasrstabbar: {
    marginHorizontal: 15,
    elevation: 0,
    paddingTop: 16,
    justifyContent: 'center',
    position: 'absolute',
    bottom: 45,
    paddingHorizontal: 10,
    borderColor: '#07B98F',
    borderTopWidth: 1,
    borderTopColor: '#07B98F',
    backgroundColor: '#014237',
    borderRadius: 15,
    height: 80,
    paddingBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
});

export default Labbbnnyteasrstab;
