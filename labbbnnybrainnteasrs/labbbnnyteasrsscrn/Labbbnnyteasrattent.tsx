// Attention intro screen

import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';

import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

import {useNavigation} from '@react-navigation/native';
import React from 'react';

const Labbbnnyteasrattent = () => {
  const navigation = useNavigation();

  return (
    <Labbbnnyteasrbg>
      <View style={styles.labbbnnyteasContainer}>
        <View style={styles.labbbnnyteasHero}>
          <View style={styles.labbbnnyteasHeroRabbitWrap}>
            <View style={styles.labbbnnyteasHeroRabbitInner}>
              <Image
                source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                style={styles.labbbnnyteasHeroBlur}
              />
              <Image
                source={require('../../assets/iimg/labbbnnytesliatentttl.png')}
                style={styles.labbbnnyteasHeroRabbit}
                resizeMode="contain"
              />
              <Image
                source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                style={styles.labbbnnyteasHeroPlatform}
              />
            </View>
          </View>
          <View style={styles.labbbnnyteasHeroTextWrap}>
            <Text style={styles.labbbnnyteasHeroText}>
              Here you will find a game of attentiveness, play with pleasure
              because that is the most important thing
            </Text>
          </View>
        </View>

        <View style={styles.labbbnnyteasCenter}>
          <Image
            source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
            style={styles.labbbnnyteasCenterBlur}
          />
          <Image
            source={require('../../assets/iimg/labbbnnytesattl.png')}
            style={styles.labbbnnyteasBigRabbit}
            resizeMode="contain"
          />

          <Image
            source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
            style={styles.labbbnnyteasBigPlatform}
          />
        </View>

        <Text style={styles.labbbnnyteasTitle}>Attention game</Text>
        <Text style={styles.labbbnnyteasSubtitle}>
          Remember all the bunnies so you can find all the matching ones later,
          just be careful, because you don't have much time.
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => {
            (navigation as any).navigate('Labbbnnyteasrattentgam');
          }}
          style={styles.labbbnnyteasStartBtn}>
          <Text style={styles.labbbnnyteasStartBtnText}>Start</Text>
        </TouchableOpacity>
      </View>
    </Labbbnnyteasrbg>
  );
};

const styles = StyleSheet.create({
  labbbnnyteasContainer: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 8,
    paddingBottom: 150,
  },
  labbbnnyteasHero: {
    flexDirection: 'row',
    gap: 7,
    alignItems: 'stretch',
    width: '88%',
    alignSelf: 'center',
    marginBottom: 10,
  },

  labbbnnyteasHeroRabbitWrap: {
    width: 108,
    height: 141,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  labbbnnyteasHeroRabbitInner: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  labbbnnyteasHeroBlur: {
    position: 'absolute',
    width: 108,
    height: 118,
  },
  labbbnnyteasHeroRabbit: {
    width: 110,
    height: 110,
    zIndex: 1,
  },
  labbbnnyteasHeroPlatform: {
    bottom: 10,
    width: 88,
    height: 20,
  },
  labbbnnyteasHeroTextWrap: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    padding: 14,
    justifyContent: 'center',
  },
  labbbnnyteasHeroText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  labbbnnyteasCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  labbbnnyteasCenterBlur: {
    width: 320,
    height: 350,
    position: 'absolute',
  },
  labbbnnyteasBigRabbit: {
    width: 290,
    height: 290,
    zIndex: 1,
  },
  labbbnnyteasBigPlatform: {
    width: 260,
    height: 55,
    marginTop: -22,
  },
  labbbnnyteasTitle: {
    marginTop: 6,
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 24,
    textAlign: 'center',
  },
  labbbnnyteasSubtitle: {
    marginTop: 10,
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center',
    width: '92%',
    alignSelf: 'center',
  },
  labbbnnyteasStartBtn: {
    marginTop: 18,
    height: 64,
    width: '80%',
    alignSelf: 'center',
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasStartBtnText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },
});

export default Labbbnnyteasrattent;
