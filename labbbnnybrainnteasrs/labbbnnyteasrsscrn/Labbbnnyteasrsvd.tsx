// Saved phrases screen

import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

import React, {useCallback, useMemo, useState} from 'react';
import {
  Image,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

type LabbbnnyteasCategoryId = 'smart' | 'nature' | 'fun';

type LabbbnnyteasSavedPhrase = {
  id: string;
  categoryId: LabbbnnyteasCategoryId;
  phrase: string;
  createdAt: number;
};

type LabbbnnyteasCategoryMeta = {
  id: LabbbnnyteasCategoryId;
  title: string;
  rabbitImage: ImageSourcePropType;
};

const LabbbnnyteasSavedPhrasesKey = 'labbbnnyteas_saved_phrases_v1';

const LabbbnnyteasCategories: LabbbnnyteasCategoryMeta[] = [
  {
    id: 'smart',
    title: 'Smart Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb1.png'),
  },
  {
    id: 'nature',
    title: 'Nature Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb2.png'),
  },
  {
    id: 'fun',
    title: 'Fun Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb3.png'),
  },
];

const LabbbnnyteasLoadSaved = async (): Promise<LabbbnnyteasSavedPhrase[]> => {
  const raw = await AsyncStorage.getItem(LabbbnnyteasSavedPhrasesKey);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(Boolean) as LabbbnnyteasSavedPhrase[];
  } catch {
    return [];
  }
};

const LabbbnnyteasSaveSaved = async (items: LabbbnnyteasSavedPhrase[]) => {
  await AsyncStorage.setItem(
    LabbbnnyteasSavedPhrasesKey,
    JSON.stringify(items),
  );
};

const Labbbnnyteasrsvd = () => {
  const navigation = useNavigation();
  const [labbbnnyteasSaved, setLabbbnnyteasSaved] = useState<
    LabbbnnyteasSavedPhrase[]
  >([]);
  const [labbbnnyteasLoaded, setLabbbnnyteasLoaded] = useState(false);

  const labbbnnyteasReload = useCallback(() => {
    let cancelled = false;
    (async () => {
      try {
        const items = await LabbbnnyteasLoadSaved();
        if (!cancelled) {
          setLabbbnnyteasSaved(items);
          setLabbbnnyteasLoaded(true);
        }
      } catch {
        if (!cancelled) {
          setLabbbnnyteasSaved([]);
          setLabbbnnyteasLoaded(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useFocusEffect(labbbnnyteasReload);

  const labbbnnyteasMetaById = useMemo(() => {
    const map = new Map<LabbbnnyteasCategoryId, LabbbnnyteasCategoryMeta>();
    LabbbnnyteasCategories.forEach(c => map.set(c.id, c));
    return map;
  }, []);

  const labbbnnyteasOnShare = async (item: LabbbnnyteasSavedPhrase) => {
    const meta = labbbnnyteasMetaById.get(item.categoryId);
    try {
      await Share.share({
        message: `${meta?.title ?? 'Labby'} phrase:\n${item.phrase}`,
      });
    } catch {
      // ignore
    }
  };

  const labbbnnyteasOnDelete = async (id: string) => {
    const next = labbbnnyteasSaved.filter(x => x.id !== id);
    setLabbbnnyteasSaved(next);
    try {
      await LabbbnnyteasSaveSaved(next);
    } catch {
      // ignore
    }
  };

  const labbbnnyteasGoToRiddles = () => {
    (navigation as any).navigate('Labbbnnyteasrriddl');
  };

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
                source={require('../../assets/iimg/labbbnnyteasavedic.png')}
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
              Here are saved phrases from bunnies, view them anytime to get
              inspired
            </Text>
          </View>
        </View>

        {labbbnnyteasLoaded && labbbnnyteasSaved.length === 0 ? (
          <>
            <View style={styles.labbbnnyteasEmptyCenter}>
              <View style={styles.labbbnnyteasQuestionRabbitInner}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                  style={{width: 320, height: 350, position: 'absolute'}}
                />
                <Image
                  source={require('../../assets/iimg/labbbnnytenosaved.png')}
                  style={styles.labbbnnyteasEmptyRabbit}
                  resizeMode="contain"
                />
                <Image
                  source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                  style={{bottom: 27, width: 240, height: 57}}
                />
              </View>
              <Text style={styles.labbbnnyteasEmptyText}>
                You have no saved phrases yet.
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={labbbnnyteasGoToRiddles}
              style={styles.labbbnnyteasEmptyBtn}>
              <Text style={styles.labbbnnyteasEmptyBtnText}>Go to riddles</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.labbbnnyteasListWrap}>
            {labbbnnyteasSaved.map(item => {
              const meta =
                labbbnnyteasMetaById.get(item.categoryId) ||
                LabbbnnyteasCategories[0];
              return (
                <View key={item.id} style={styles.labbbnnyteasRow}>
                  <View style={styles.labbbnnyteasRowRabbitWrap}>
                    <View style={styles.labbbnnyteasRowRabbitInner}>
                      <Image
                        source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                        style={styles.labbbnnyteasRowBlur}
                      />
                      <Image
                        source={meta.rabbitImage}
                        style={styles.labbbnnyteasRowRabbit}
                        resizeMode="contain"
                      />
                      <Image
                        source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                        style={styles.labbbnnyteasRowPlatform}
                      />
                    </View>
                  </View>

                  <View style={styles.labbbnnyteasRowCard}>
                    <Text style={styles.labbbnnyteasRowTitle}>
                      {meta.title}
                    </Text>
                    <Text
                      numberOfLines={2}
                      style={styles.labbbnnyteasRowPhrase}>
                      {item.phrase}
                    </Text>

                    <View style={styles.labbbnnyteasRowActions}>
                      <TouchableOpacity
                        activeOpacity={0.85}
                        onPress={() => labbbnnyteasOnShare(item)}
                        style={styles.labbbnnyteasShareBtn}>
                        <Text style={styles.labbbnnyteasShareBtnText}>
                          Share
                        </Text>
                      </TouchableOpacity>

                      <Pressable
                        onPress={() => labbbnnyteasOnDelete(item.id)}
                        style={styles.labbbnnyteasTrashBtn}>
                        <Image
                          source={require('../../assets/iimg/labbbnnyteasdel.png')}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}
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
  labbbnnyteasQuestionRabbitInner: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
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

  labbbnnyteasEmptyCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  labbbnnyteasEmptyRabbit: {
    width: 280,
    height: 280,
    zIndex: 1,
  },
  labbbnnyteasEmptyText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 20,
    textAlign: 'center',
    width: '88%',
    alignSelf: 'center',
    bottom: 20,
  },
  labbbnnyteasEmptyBtn: {
    marginTop: 18,
    height: 66,
    width: '88%',
    alignSelf: 'center',
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasEmptyBtnText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },

  labbbnnyteasListWrap: {
    marginTop: 18,
    gap: 14,
  },
  labbbnnyteasRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    width: '97%',
    alignSelf: 'center',
  },
  labbbnnyteasRowRabbitWrap: {
    width: 111,
    height: 115,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  labbbnnyteasRowRabbitInner: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  labbbnnyteasRowBlur: {
    position: 'absolute',
    width: 100,
    height: 100,
  },
  labbbnnyteasRowRabbit: {
    width: 100,
    height: 100,
    top: 5,
    zIndex: 1,
  },
  labbbnnyteasRowPlatform: {
    bottom: 14,
    width: 80,
    height: 20,
  },
  labbbnnyteasRowCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingHorizontal: 12,
    paddingVertical: 5,
    minHeight: 112,
  },
  labbbnnyteasRowTitle: {
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 18,
    marginBottom: 4,
  },
  labbbnnyteasRowPhrase: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    marginBottom: 10,
  },
  labbbnnyteasRowActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  labbbnnyteasShareBtn: {
    height: 28,
    width: 158,
    borderRadius: 10,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasShareBtnText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 14,
  },
  labbbnnyteasTrashBtn: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasTrashText: {
    fontSize: 14,
  },
});

export default Labbbnnyteasrsvd;
