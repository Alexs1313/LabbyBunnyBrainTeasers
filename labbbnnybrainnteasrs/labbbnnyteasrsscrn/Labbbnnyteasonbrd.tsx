// Onboarding screen

import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

import {useNavigation} from '@react-navigation/native';

import React, {useState} from 'react';
import {View, Text, Image, StyleSheet, TouchableOpacity} from 'react-native';

const labbbnnyteasScreens = [
  {
    id: 1,
    title: 'Welcome to Labby’s World',
    subtitle:
      'Hey! I’m Labby. Let’s explore riddles, stories, and fun challenges together.',
    image: require('../../assets/iimg/labbbnnyteasobrd1.png'),
    buttonLbbl: 'Next',
  },
  {
    id: 2,
    title: 'Solve Riddles, Get Wisdom',
    subtitle:
      'Choose a category and solve riddles. Get special phrases from me if you answer correctly.',
    image: require('../../assets/iimg/labbbnnyteasobrd2.png'),
    buttonLbbl: 'Okay',
  },
  {
    id: 3,
    title: 'Stories & Saved Phrases',
    subtitle:
      'Read my stories anytime. Save your favorite phrases and build your collection.',
    image: require('../../assets/iimg/labbbnnyteasobrd3.png'),
    buttonLbbl: 'Continue',
  },
  {
    id: 4,
    title: 'Find the Right Bunny',
    subtitle:
      'Test your focus in the mini game. Find all the right bunnies before time runs out.',
    image: require('../../assets/iimg/labbbnnyteasobrd4.png'),
    buttonLbbl: 'Understood',
  },
];

const Labbbnnyteasonbrd = () => {
  const navigation = useNavigation();
  const [labbbnnyteasIndex, setLabbbnnyteasIndex] = useState(0);

  const labbbnnyteasOnNext = () => {
    labbbnnyteasIndex < 3
      ? setLabbbnnyteasIndex(labbbnnyteasIndex + 1)
      : navigation.replace('Labbbnnyteasrstab' as never);
  };

  return (
    <Labbbnnyteasrbg>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          paddingTop: 90,
          paddingBottom: 55,
        }}>
        <Text style={styles.labbbnnyteastitle}>
          {labbbnnyteasScreens[labbbnnyteasIndex].title}
        </Text>
        <Text style={styles.labbbnnyteassubtitle}>
          {labbbnnyteasScreens[labbbnnyteasIndex].subtitle}
        </Text>

        <View
          style={{
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Image
            source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
            style={{
              position: 'absolute',
            }}
          />

          <Image
            source={labbbnnyteasScreens[labbbnnyteasIndex].image}
            style={[{zIndex: 1}, labbbnnyteasIndex === 1 && {left: 12}]}
          />

          <Image
            source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
            style={{
              bottom: 20,
            }}
          />
        </View>

        <TouchableOpacity
          style={styles.labbbnnyteasgetstartedbutton}
          onPress={labbbnnyteasOnNext}
          activeOpacity={0.8}>
          <Text style={styles.labbbnnyteasgetbuttontext}>
            {labbbnnyteasScreens[labbbnnyteasIndex].buttonLbbl}
          </Text>
        </TouchableOpacity>
      </View>
    </Labbbnnyteasrbg>
  );
};

const styles = StyleSheet.create({
  labbbnnyteastitle: {
    fontSize: 24,
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    textAlign: 'center',
  },
  labbbnnyteassubtitle: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'NotoSans-Regular',
    textAlign: 'center',
    marginTop: 28,
    marginBottom: 26,
    paddingHorizontal: 20,
    lineHeight: 25,
  },
  labbbnnyteasgetstartedbutton: {
    backgroundColor: '#E6B30A',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '89%',
    alignSelf: 'center',
    height: 66,
    borderWidth: 1,
    borderColor: '#967302',
    marginTop: 20,
  },
  labbbnnyteasgetbuttontext: {
    fontSize: 24,
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    textAlign: 'center',
  },
});

export default Labbbnnyteasonbrd;
