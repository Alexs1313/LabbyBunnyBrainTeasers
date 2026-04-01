// Riddles screen

import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

import {useNavigation} from '@react-navigation/native';

import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';

type LabbbnnyteasCategoryId = 'smart' | 'nature' | 'fun';

type LabbbnnyteasCategory = {
  id: LabbbnnyteasCategoryId;
  title: string;
  subtitle: string;
  rabbitImage: ImageSourcePropType;
};

const LabbbnnyteasRiddlesCategories: LabbbnnyteasCategory[] = [
  {
    id: 'smart',
    title: 'Smart Labby',
    subtitle: 'Riddles for logic, thinking and intelligence',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb1.png'),
  },
  {
    id: 'nature',
    title: 'Nature Labby',
    subtitle: 'Riddles about the world around us',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb2.png'),
  },
  {
    id: 'fun',
    title: 'Fun Labby',
    subtitle: 'Easy and funny riddles',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb3.png'),
  },
];

const Labbbnnyteasrriddl = () => {
  const navigation = useNavigation();

  const labbbnnyteasPickCategory = (id: LabbbnnyteasCategoryId) => {
    (navigation as any).navigate('Labbbnnyteasrriddlqiz', {
      labbbnnyteasCategoryId: id,
    });
  };

  const labbbnnyteasPickRandomCategory = () => {
    const ids: LabbbnnyteasCategoryId[] = ['smart', 'nature', 'fun'];
    const next = ids[Math.floor(Math.random() * ids.length)];
    labbbnnyteasPickCategory(next);
  };

  return (
    <Labbbnnyteasrbg>
      <View style={styles.labbbnnyteasContainer}>
        <View style={styles.labbbnnyteasHero}>
          <View style={styles.labbbnnyteasHeroRabbitWrap}>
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
                  width: 108,
                  height: 118,
                }}
              />

              <Image
                source={require('../../assets/iimg/labbbnnyteariddllog.png')}
                style={styles.labbbnnyteasHeroRabbit}
                resizeMode="contain"
              />

              <Image
                source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                style={{
                  bottom: 15,
                  width: 88,
                  height: 20,
                }}
              />
            </View>
          </View>
          <View style={styles.labbbnnyteasHeroTextWrap}>
            <Text style={styles.labbbnnyteasHeroText}>
              Choose a category and guess the riddle, if you guess correctly you
              will receive a signature phrase from the rabbit
            </Text>
          </View>
        </View>

        <View style={styles.labbbnnyteasCategories}>
          {LabbbnnyteasRiddlesCategories.map(cat => (
            <View key={cat.id} style={styles.labbbnnyteasCategoryCard}>
              <View style={styles.labbbnnyteasCategoryRabbitWrap}>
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
                      width: 100,
                      height: 100,
                    }}
                  />

                  <Image
                    source={cat.rabbitImage}
                    style={styles.labbbnnyteasCategoryRabbit}
                    resizeMode="contain"
                  />

                  <Image
                    source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                    style={{
                      bottom: 14,
                      width: 80,
                      height: 20,
                    }}
                  />
                </View>
              </View>
              <View style={styles.labbbnnyteasCategoryContent}>
                <Text style={styles.labbbnnyteasCategoryTitle}>
                  {cat.title}
                </Text>
                <Text style={styles.labbbnnyteasCategorySubtitle}>
                  {cat.subtitle}
                </Text>
                <TouchableOpacity
                  onPress={() => labbbnnyteasPickCategory(cat.id)}
                  activeOpacity={0.85}
                  style={styles.labbbnnyteasChooseBtn}>
                  <Text style={styles.labbbnnyteasChooseBtnText}>Choose</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          onPress={labbbnnyteasPickRandomCategory}
          activeOpacity={0.85}
          style={styles.labbbnnyteasRandomBtn}>
          <Text style={styles.labbbnnyteasRandomBtnText}>
            Choose a random category
          </Text>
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
  labbbnnyteasHeroRabbit: {
    width: 110,
    height: 110,
    zIndex: 1,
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

  labbbnnyteasCategories: {
    marginTop: 18,
    gap: 14,
  },
  labbbnnyteasCategoryCard: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  labbbnnyteasCategoryRabbitWrap: {
    width: 111,
    height: 111,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  labbbnnyteasCategoryRabbit: {
    width: 100,
    height: 100,
    top: 5,
    zIndex: 1,
  },
  labbbnnyteasCategoryContent: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingHorizontal: 12,
    paddingVertical: 5,
    minHeight: 112,
  },
  labbbnnyteasCategoryTitle: {
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
    marginBottom: 4,
  },
  labbbnnyteasCategorySubtitle: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    lineHeight: 18,
    marginBottom: 10,
  },
  labbbnnyteasChooseBtn: {
    height: 28,
    width: 158,
    borderRadius: 10,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 26,
  },
  labbbnnyteasChooseBtnText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 14,
  },

  labbbnnyteasRandomBtn: {
    marginTop: 44,
    height: 64,
    width: '88%',
    alignSelf: 'center',
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasRandomBtnText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default Labbbnnyteasrriddl;
