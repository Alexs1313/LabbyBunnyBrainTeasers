// Colleccion screen

import Share from 'react-native-share';

import {captureRef} from 'react-native-view-shot';

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';
import RNFS from 'react-native-fs';

type LabbbnnyteasWallpaper = {
  id: string;
  price: number;
  image: ImageSourcePropType;
};

const LabbbnnyteasCarrotsKey = 'labbbnnyteas_carrots_v1';
const LabbbnnyteasDefaultCarrots = 20;
const LabbbnnyteasOwnedWallpapersKey = 'labbbnnyteas_owned_wallpapers_v1';

const LabbbnnyteasPad3 = (n: number) => String(Math.max(0, n)).padStart(3, '0');

const LabbbnnyteasLoadNumber = async (key: string) => {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) {
    return null;
  }
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
};

const LabbbnnyteasLoadStringArray = async (key: string): Promise<string[]> => {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
};

const Labbbnnyteascollct = () => {
  const wallpapers: LabbbnnyteasWallpaper[] = useMemo(
    () => [
      {
        id: 'wp_1',
        price: 10,
        image: require('../../assets/iimg/labbbnnytcol1.png'),
      },
      {
        id: 'wp_2',
        price: 15,
        image: require('../../assets/iimg/labbbnnytcol2.png'),
      },
      {
        id: 'wp_3',
        price: 20,
        image: require('../../assets/iimg/labbbnnytcol3.png'),
      },
      {
        id: 'wp_4',
        price: 25,
        image: require('../../assets/iimg/labbbnnytcol4.png'),
      },
      {
        id: 'wp_5',
        price: 30,
        image: require('../../assets/iimg/labbbnnytcol5.png'),
      },
      {
        id: 'wp_6',
        price: 35,
        image: require('../../assets/iimg/labbbnnytcol6.png'),
      },
      {
        id: 'wp_7',
        price: 40,
        image: require('../../assets/iimg/labbbnnytcol7.png'),
      },
    ],
    [],
  );

  const [labbbnnyteasCarrots, setLabbbnnyteasCarrots] = useState(
    LabbbnnyteasDefaultCarrots,
  );
  const [labbbnnyteasOwnedIds, setLabbbnnyteasOwnedIds] = useState<string[]>(
    [],
  );
  const [labbbnnyteasActiveId, setLabbbnnyteasActiveId] = useState<
    string | null
  >(null);
  const [labbbnnyteasShakingId, setLabbbnnyteasShakingId] = useState<
    string | null
  >(null);
  const labbbnnyteasImageRef = useRef(null);
  const labbbnnyteasShakeX = useRef(new Animated.Value(0)).current;

  const labbbnnyteasRunTileShake = (itemId: string) => {
    labbbnnyteasShakeX.stopAnimation();
    setLabbbnnyteasShakingId(itemId);
    labbbnnyteasShakeX.setValue(0);
    Animated.sequence([
      Animated.timing(labbbnnyteasShakeX, {
        toValue: 10,
        duration: 45,
        useNativeDriver: true,
      }),
      Animated.timing(labbbnnyteasShakeX, {
        toValue: -10,
        duration: 45,
        useNativeDriver: true,
      }),
      Animated.timing(labbbnnyteasShakeX, {
        toValue: 8,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(labbbnnyteasShakeX, {
        toValue: -8,
        duration: 40,
        useNativeDriver: true,
      }),
      Animated.timing(labbbnnyteasShakeX, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start(({finished}) => {
      if (finished) {
        setLabbbnnyteasShakingId(null);
      }
    });
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await LabbbnnyteasLoadNumber(LabbbnnyteasCarrotsKey);
      const initial =
        stored === null ? LabbbnnyteasDefaultCarrots : stored;
      if (stored === null) {
        await AsyncStorage.setItem(LabbbnnyteasCarrotsKey, String(initial));
      }
      const owned = await LabbbnnyteasLoadStringArray(
        LabbbnnyteasOwnedWallpapersKey,
      );
      if (!cancelled) {
        setLabbbnnyteasCarrots(initial);
        setLabbbnnyteasOwnedIds(owned);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const ownedSet = useMemo(
    () => new Set(labbbnnyteasOwnedIds),
    [labbbnnyteasOwnedIds],
  );

  const labbbnnyteasSaveOwned = async (ids: string[]) => {
    setLabbbnnyteasOwnedIds(ids);
    try {
      await AsyncStorage.setItem(
        LabbbnnyteasOwnedWallpapersKey,
        JSON.stringify(ids),
      );
    } catch {
      console.log('error');
    }
  };

  const labbbnnyteasUpdateCarrots = async (next: number) => {
    setLabbbnnyteasCarrots(next);
    try {
      await AsyncStorage.setItem(LabbbnnyteasCarrotsKey, String(next));
    } catch {
      console.log('error');
    }
  };

  const labbbnnyteasOnTapWallpaper = async (item: LabbbnnyteasWallpaper) => {
    const isOwned = ownedSet.has(item.id);
    if (isOwned) {
      setLabbbnnyteasActiveId(prev => (prev === item.id ? null : item.id));
      return;
    }
    if (labbbnnyteasCarrots < item.price) {
      labbbnnyteasRunTileShake(item.id);
      return;
    }
    const nextCarrots = labbbnnyteasCarrots - item.price;
    await labbbnnyteasUpdateCarrots(nextCarrots);
    await labbbnnyteasSaveOwned([item.id, ...labbbnnyteasOwnedIds]);
    setLabbbnnyteasActiveId(item.id);
  };

  const shareLabbbnnyteasImage = async () => {
    try {
      const labbbnnyteasTmpUri = await captureRef(labbbnnyteasImageRef, {
        format: 'png',
        quality: 1,
        result: 'tmpfile',
      });

      const labbbnnyteasFileUri = labbbnnyteasTmpUri.startsWith('file://')
        ? labbbnnyteasTmpUri
        : `file://${labbbnnyteasTmpUri}`;

      const labbbnnyteasPathToCheck = labbbnnyteasFileUri.replace(
        'file://',
        '',
      );
      const labbbnnyteasExists = await RNFS.exists(labbbnnyteasPathToCheck);

      if (!labbbnnyteasExists) {
        return;
      }

      await Share.open({
        url: labbbnnyteasTmpUri,
        type: 'image/png',
        failOnCancel: false,
      });
    } catch (labbbnnyteasError: unknown) {
      if (
        labbbnnyteasError instanceof Error &&
        !labbbnnyteasError.message?.includes('User did not share')
      ) {
        console.error('shareLabbbnnyteasImage error', labbbnnyteasError);
      }
    }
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
                source={require('../../assets/iimg/labbbnnytcoll.png')}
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
              Here is a collection of wallpapers that you can exchange for
              carrots
            </Text>
          </View>
        </View>

        <View style={styles.labbbnnyteasBalanceRow}>
          <View style={styles.labbbnnyteasBalanceIconBox}>
            <Image source={require('../../assets/iimg/labbbnnytecarr.png')} />
          </View>
          <View style={styles.labbbnnyteasBalanceValueBox}>
            <Text style={styles.labbbnnyteasBalanceValueText}>
              {LabbbnnyteasPad3(labbbnnyteasCarrots)}
            </Text>
          </View>
        </View>

        <View style={styles.labbbnnyteasGrid}>
          {wallpapers.map(item => {
            const isOwned = ownedSet.has(item.id);
            const isActive = labbbnnyteasActiveId === item.id;
            const labbbnnyteasTileShakeStyle =
              labbbnnyteasShakingId === item.id
                ? {transform: [{translateX: labbbnnyteasShakeX}]}
                : undefined;
            return (
              <Animated.View
                key={item.id}
                style={[styles.labbbnnyteasTileOuter, labbbnnyteasTileShakeStyle]}>
              <Pressable
                onPress={() => labbbnnyteasOnTapWallpaper(item)}
                style={styles.labbbnnyteasTile}>
                <Image
                  source={item.image}
                  style={styles.labbbnnyteasTileImage}
                  resizeMode="cover"
                  ref={labbbnnyteasImageRef}
                />

                {isOwned && isActive && (
                  <View style={styles.labbbnnyteasTileActions}>
                    <TouchableOpacity
                      activeOpacity={0.85}
                      onPress={shareLabbbnnyteasImage}
                      style={styles.labbbnnyteasActionBtn}>
                      <Image
                        source={require('../../assets/iimg/labbbnnytshr.png')}
                      />
                    </TouchableOpacity>
                  </View>
                )}

                {!isOwned && (
                  <View style={styles.labbbnnyteasPricePill}>
                    <View style={styles.labbbnnyteasPriceIconBox}>
                      <Image
                        source={require('../../assets/iimg/labbbnnytecarr.png')}
                        style={{width: 16, height: 42}}
                      />
                    </View>
                    <View style={styles.labbbnnyteasPriceValueBox}>
                      <Text style={styles.labbbnnyteasPriceValueText}>
                        {LabbbnnyteasPad3(item.price)}
                      </Text>
                    </View>
                  </View>
                )}
              </Pressable>
              </Animated.View>
            );
          })}
        </View>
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
    marginBottom: 18,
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
    bottom: 9,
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

  labbbnnyteasBalanceRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 6,
    marginBottom: 18,
    gap: 5,
    alignItems: 'center',
  },
  labbbnnyteasBalanceIconBox: {
    width: 58,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBalanceValueBox: {
    width: 100,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBalanceValueText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
    letterSpacing: 1,
  },
  labbbnnyteasCarrotEmoji: {
    fontSize: 26,
  },

  labbbnnyteasGrid: {
    width: '94%',
    alignSelf: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  labbbnnyteasTileOuter: {
    width: '47%',
  },
  labbbnnyteasTile: {
    width: '100%',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
  },
  labbbnnyteasTileImage: {
    width: '100%',
    height: 230,
    borderRadius: 15,
    overflow: 'hidden',
  },

  labbbnnyteasPricePill: {
    position: 'absolute',
    left: 16,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  labbbnnyteasPriceIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasPriceValueBox: {
    width: 78,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasCarrotEmojiSmall: {
    fontSize: 20,
  },
  labbbnnyteasPriceValueText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 18,
    letterSpacing: 1,
  },

  labbbnnyteasOwnedPill: {
    position: 'absolute',
    left: 16,
    bottom: 16,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  labbbnnyteasOwnedText: {
    color: '#06C9A0',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 16,
  },

  labbbnnyteasTileActions: {
    position: 'absolute',
    left: 10,
    right: 10,
    bottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
  },
  labbbnnyteasActionBtn: {
    width: 46,
    height: 46,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasActionBtnText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 18,
  },
});

export default Labbbnnyteascollct;
