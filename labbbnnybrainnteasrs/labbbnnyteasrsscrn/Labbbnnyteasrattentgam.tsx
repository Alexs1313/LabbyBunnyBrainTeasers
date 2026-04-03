// Attention screen

import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';

type LabbbnnyteasBunnyId = 'smart' | 'nature' | 'fun';

type LabbbnnyteasBunnyMeta = {
  id: LabbbnnyteasBunnyId;
  image: ImageSourcePropType;
};

type LabbbnnyteasPhase = 'memorize' | 'find' | 'result';

type LabbbnnyteasCard = {
  id: string;
  bunnyId: LabbbnnyteasBunnyId;
};

const LabbbnnyteasCarrotsKey = 'labbbnnyteas_carrots_v1';
const LabbbnnyteasDefaultCarrots = 20;

const LabbbnnyteasBunnies: LabbbnnyteasBunnyMeta[] = [
  {id: 'smart', image: require('../../assets/iimg/labbbnnyteasrrb1.png')},
  {id: 'nature', image: require('../../assets/iimg/labbbnnyteasrrb2.png')},
  {id: 'fun', image: require('../../assets/iimg/labbbnnyteasrrb3.png')},
];

const LabbbnnyteasPad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

const LabbbnnyteasShuffle = <T,>(arr: T[]) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
};

const LabbbnnyteasLoadCarrots = async (): Promise<number> => {
  const raw = await AsyncStorage.getItem(LabbbnnyteasCarrotsKey);
  if (raw === null || raw === '') {
    await AsyncStorage.setItem(
      LabbbnnyteasCarrotsKey,
      String(LabbbnnyteasDefaultCarrots),
    );
    return LabbbnnyteasDefaultCarrots;
  }
  const n = Number(raw);
  if (!Number.isFinite(n)) {
    await AsyncStorage.setItem(
      LabbbnnyteasCarrotsKey,
      String(LabbbnnyteasDefaultCarrots),
    );
    return LabbbnnyteasDefaultCarrots;
  }
  return n;
};

const LabbbnnyteasAddCarrots = async (delta: number) => {
  const prev = await LabbbnnyteasLoadCarrots();
  const next = Math.max(0, prev + delta);
  await AsyncStorage.setItem(LabbbnnyteasCarrotsKey, String(next));
  return next;
};

const LabbbnnyteasBuildDeck = () => {
  const target = LabbbnnyteasBunnies[Math.floor(Math.random() * 3)].id;
  const targetCount = 4;
  const total = 12;

  const others = LabbbnnyteasBunnies.map(b => b.id).filter(id => id !== target);
  const deck: LabbbnnyteasCard[] = [];

  for (let i = 0; i < targetCount; i++) {
    deck.push({id: `t_${i}`, bunnyId: target});
  }

  for (let i = 0; i < total - targetCount; i++) {
    deck.push({id: `o_${i}`, bunnyId: others[i % others.length]});
  }

  return {target, deck: LabbbnnyteasShuffle(deck)};
};

const Labbbnnyteasrattentgam = () => {
  const navigation = useNavigation();

  const [{target, deck}] = useState(() => LabbbnnyteasBuildDeck());
  const targetMeta = useMemo(() => {
    return (
      LabbbnnyteasBunnies.find(b => b.id === target) || LabbbnnyteasBunnies[0]
    );
  }, [target]);

  const [labbbnnyteasPhase, setLabbbnnyteasPhase] =
    useState<LabbbnnyteasPhase>('memorize');

  const [labbbnnyteasMemorizeSeconds, setLabbbnnyteasMemorizeSeconds] =
    useState(7);
  const [labbbnnyteasFindSeconds, setLabbbnnyteasFindSeconds] = useState(45);
  const labbbnnyteasTimerRef = useRef<ReturnType<typeof setInterval> | null>(
    null,
  );
  const labbbnnyteasCloseRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  const [labbbnnyteasRevealed, setLabbbnnyteasRevealed] = useState<Set<number>>(
    () => new Set(),
  );
  const [labbbnnyteasSolved, setLabbbnnyteasSolved] = useState<Set<number>>(
    () => new Set(),
  );
  const [labbbnnyteasWrongRevealed, setLabbbnnyteasWrongRevealed] = useState<
    number | null
  >(null);
  const [labbbnnyteasFound, setLabbbnnyteasFound] = useState(0);
  const [labbbnnyteasReward, setLabbbnnyteasReward] = useState(0);
  const [labbbnnyteasAttemptsLeft, setLabbbnnyteasAttemptsLeft] = useState(4);

  const stopTimers = () => {
    if (labbbnnyteasTimerRef.current) {
      clearInterval(labbbnnyteasTimerRef.current);
      labbbnnyteasTimerRef.current = null;
    }
    if (labbbnnyteasCloseRef.current) {
      clearTimeout(labbbnnyteasCloseRef.current);
      labbbnnyteasCloseRef.current = null;
    }
  };

  const startMemorizeTimer = () => {
    stopTimers();
    labbbnnyteasTimerRef.current = setInterval(() => {
      setLabbbnnyteasMemorizeSeconds(s => s - 1);
    }, 1000);
  };

  const startFindTimer = () => {
    stopTimers();
    labbbnnyteasTimerRef.current = setInterval(() => {
      setLabbbnnyteasFindSeconds(s => s - 1);
    }, 1000);
  };

  useEffect(() => {
    startMemorizeTimer();
    return () => stopTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (labbbnnyteasPhase !== 'memorize') {
      return;
    }
    if (labbbnnyteasMemorizeSeconds <= 0) {
      stopTimers();
      setLabbbnnyteasPhase('find');
      setLabbbnnyteasMemorizeSeconds(0);
      setLabbbnnyteasRevealed(new Set());
      setLabbbnnyteasAttemptsLeft(4);
      startFindTimer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labbbnnyteasMemorizeSeconds, labbbnnyteasPhase]);

  useEffect(() => {
    if (labbbnnyteasPhase !== 'find') {
      return;
    }
    if (labbbnnyteasFindSeconds <= 0) {
      stopTimers();
      finishGame(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labbbnnyteasFindSeconds, labbbnnyteasPhase]);

  const finishGame = async (won: boolean) => {
    if (labbbnnyteasPhase === 'result') {
      return;
    }
    stopTimers();
    const coins = won ? 10 : 5;
    setLabbbnnyteasReward(coins);
    setLabbbnnyteasPhase('result');
    try {
      await LabbbnnyteasAddCarrots(coins);
    } catch {
      // ignore
    }
  };

  const onPressCard = (idx: number) => {
    if (labbbnnyteasPhase !== 'find') {
      return;
    }
    if (labbbnnyteasWrongRevealed !== null) {
      return;
    }
    if (labbbnnyteasSolved.has(idx)) {
      return;
    }
    if (labbbnnyteasAttemptsLeft <= 0) {
      return;
    }

    setLabbbnnyteasRevealed(prev => new Set(prev).add(idx));

    const isCorrect = deck[idx].bunnyId === target;
    if (isCorrect) {
      setLabbbnnyteasSolved(prev => {
        const next = new Set(prev);
        next.add(idx);
        return next;
      });
      setLabbbnnyteasFound(v => {
        const next = v + 1;
        if (next >= 4) {
          finishGame(true);
        }
        return next;
      });
      return;
    }

    setLabbbnnyteasWrongRevealed(idx);
    setLabbbnnyteasAttemptsLeft(prev => prev - 1);
    labbbnnyteasCloseRef.current = setTimeout(() => {
      setLabbbnnyteasRevealed(prev => {
        const next = new Set(prev);
        next.delete(idx);
        return next;
      });
      setLabbbnnyteasWrongRevealed(null);
      setLabbbnnyteasAttemptsLeft(prev => {
        if (prev <= 0) {
          finishGame(false);
          return 0;
        }
        return prev;
      });
    }, 1400);
  };

  const onShare = async () => {
    const text =
      labbbnnyteasPhase === 'result'
        ? `Attention game result: ${labbbnnyteasFound}/4. Carrots earned: ${labbbnnyteasReward}.`
        : 'I am playing the attention game!';
    try {
      await Share.share({message: text});
    } catch {
      // ignore
    }
  };

  const renderGrid = (showAll: boolean) => {
    return (
      <View style={styles.labbbnnyteasGrid}>
        {deck.map((card, idx) => {
          const isOpen =
            showAll ||
            labbbnnyteasRevealed.has(idx) ||
            labbbnnyteasSolved.has(idx);
          const bunnyMeta =
            LabbbnnyteasBunnies.find(b => b.id === card.bunnyId) ||
            LabbbnnyteasBunnies[0];
          return (
            <Pressable
              key={card.id}
              onPress={() => onPressCard(idx)}
              style={[
                styles.labbbnnyteasDoorOuter,
                (labbbnnyteasRevealed.has(idx) ||
                  labbbnnyteasSolved.has(idx)) &&
                  styles.labbbnnyteasDoorOuterActive,
              ]}>
              <ImageBackground
                resizeMode="stretch"
                source={
                  isOpen
                    ? require('../../assets/iimg/labbbnnyteopnd.png')
                    : require('../../assets/iimg/labbbnnyteclsd.png')
                }
                style={styles.labbbnnyteasDoorInner}>
                {isOpen ? (
                  <Image
                    source={bunnyMeta.image}
                    style={styles.labbbnnyteasDoorBunny}
                    resizeMode="contain"
                  />
                ) : (
                  <View style={styles.labbbnnyteasDoorClosed} />
                )}
              </ImageBackground>
            </Pressable>
          );
        })}
      </View>
    );
  };

  return (
    <Labbbnnyteasrbg>
      <View style={styles.labbbnnyteasContainer}>
        <View style={styles.labbbnnyteasTopRow}>
          <View style={styles.labbbnnyteasTopRabbitWrap}>
            <View style={styles.labbbnnyteasTopRabbitInner}>
              <Image
                source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                style={styles.labbbnnyteasBlurBg}
              />
              <Image
                source={require('../../assets/iimg/labbbnnytesliatentttl.png')}
                style={styles.labbbnnyteasTopRabbit}
                resizeMode="contain"
              />
              <Image
                source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                style={styles.labbbnnyteasTopPlatform}
              />
            </View>
          </View>

          <View style={styles.labbbnnyteasTopTextWrap}>
            <Text style={styles.labbbnnyteasTopText}>
              {labbbnnyteasPhase === 'memorize'
                ? 'Be careful, you need to remember all the bunnies, because you never know which ones you will need to find.'
                : labbbnnyteasPhase === 'find'
                ? 'Now you need to find the right bunny, just watch the time.'
                : 'Here are your results, I hope you had a good time'}
            </Text>
          </View>
        </View>

        {labbbnnyteasPhase === 'memorize' && (
          <>
            <View style={styles.labbbnnyteasTimerRowSolo}>
              <View style={styles.labbbnnyteasTimerIconWrap}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteartmr.png')}
                />
              </View>
              <View style={styles.labbbnnyteasTimerValueWrap}>
                <Text style={styles.labbbnnyteasTimerValueText}>
                  00:
                  {LabbbnnyteasPad2(Math.max(0, labbbnnyteasMemorizeSeconds))}
                </Text>
              </View>
            </View>
            {renderGrid(true)}
            <View style={styles.labbbnnyteasBottomRowSingle}>
              <TouchableOpacity
                style={styles.labbbnnyteasBottomBackBtn}
                activeOpacity={0.85}
                onPress={() => navigation.goBack()}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteariddbak.png')}
                />
              </TouchableOpacity>
            </View>
          </>
        )}

        {labbbnnyteasPhase === 'find' && (
          <>
            <View style={styles.labbbnnyteasInfoRow}>
              <View
                style={{flexDirection: 'row', gap: 4, alignItems: 'center'}}>
                <View style={styles.labbbnnyteasInfoBox}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={{width: 58, height: 58, position: 'absolute'}}
                  />
                  <Image
                    source={targetMeta.image}
                    style={styles.labbbnnyteasInfoBunny}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.labbbnnyteasInfoValueBox}>
                  <Text style={styles.labbbnnyteasInfoValueText}>
                    {labbbnnyteasFound}/4
                  </Text>
                </View>
              </View>

              <View
                style={{flexDirection: 'row', gap: 4, alignItems: 'center'}}>
                <View style={styles.labbbnnyteasInfoBox}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteartmr.png')}
                  />
                </View>
                <View style={styles.labbbnnyteasInfoValueBox}>
                  <Text style={styles.labbbnnyteasInfoValueText}>
                    00:{LabbbnnyteasPad2(Math.max(0, labbbnnyteasFindSeconds))}
                  </Text>
                </View>
              </View>
            </View>

            {renderGrid(false)}

            <View style={styles.labbbnnyteasBottomRowSingle}>
              <TouchableOpacity
                style={styles.labbbnnyteasBottomBackBtn}
                activeOpacity={0.85}
                onPress={() => navigation.goBack()}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteariddbak.png')}
                />
              </TouchableOpacity>
            </View>
          </>
        )}

        {labbbnnyteasPhase === 'result' && (
          <>
            <View style={styles.labbbnnyteasResultCenter}>
              <View style={styles.labbbnnyteasResultRabbitWrap}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                  style={styles.labbbnnyteasResultBlur}
                />
                <Image
                  source={require('../../assets/iimg/labbbnnytesattl.png')}
                  style={styles.labbbnnyteasResultRabbit}
                  resizeMode="contain"
                />
                <Image
                  source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                  style={styles.labbbnnyteasResultPlatform}
                />
              </View>
            </View>

            <View style={styles.labbbnnyteasResultStatsCard}>
              <View style={styles.labbbnnyteasStatRow}>
                <View style={styles.labbbnnyteasStatIconBox}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={{width: 58, height: 58, position: 'absolute'}}
                  />
                  <Image
                    source={targetMeta.image}
                    style={[
                      styles.labbbnnyteasStatIcon,
                      {width: 60, height: 55},
                    ]}
                    resizeMode="contain"
                  />
                </View>
                <View style={styles.labbbnnyteasStatValueBox}>
                  <Text style={styles.labbbnnyteasStatValueText}>
                    {labbbnnyteasFound}/4
                  </Text>
                </View>
              </View>
              <View style={styles.labbbnnyteasStatRow}>
                <View style={styles.labbbnnyteasStatIconBox}>
                  <Image
                    source={require('../../assets/iimg/labbbnnytecarr.png')}
                  />
                </View>
                <View style={styles.labbbnnyteasStatValueBox}>
                  <Text style={styles.labbbnnyteasStatValueText}>
                    {labbbnnyteasReward.toString().padStart(3, '0')}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.labbbnnyteasResultBottomRow}>
              <TouchableOpacity
                style={styles.labbbnnyteasBottomBackBtn}
                activeOpacity={0.85}
                onPress={() => navigation.goBack()}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteariddbak.png')}
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.labbbnnyteasBottomChooseBtn}
                activeOpacity={0.85}
                onPress={onShare}>
                <Text style={styles.labbbnnyteasBottomChooseText}>Share</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </Labbbnnyteasrbg>
  );
};

const styles = StyleSheet.create({
  labbbnnyteasTopRabbitWrap: {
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
  labbbnnyteasContainer: {
    flex: 1,
    paddingTop: 55,
    paddingHorizontal: 8,
    paddingBottom: 110,
  },
  labbbnnyteasTopRow: {
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
    width: '88%',
    alignSelf: 'center',
  },
  labbbnnyteasTopRabbitInner: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  labbbnnyteasBlurBg: {
    position: 'absolute',
    width: 108,
    height: 118,
  },
  labbbnnyteasTopRabbit: {
    width: 110,
    height: 110,
    zIndex: 1,
  },
  labbbnnyteasTopPlatform: {
    bottom: 9,
    width: 88,
    height: 20,
  },
  labbbnnyteasTopTextWrap: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    padding: 14,
    justifyContent: 'center',
  },
  labbbnnyteasTopText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },

  labbbnnyteasTimerRowSolo: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 24,
    gap: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  labbbnnyteasTimerIconWrap: {
    width: 58,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasTimerValueWrap: {
    minWidth: 100,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  labbbnnyteasTimerValueText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 18,
  },

  labbbnnyteasInfoRow: {
    flexDirection: 'row',
    width: '93%',
    alignSelf: 'center',
    marginTop: 18,
    gap: 10,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labbbnnyteasInfoBox: {
    width: 58,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasInfoBunny: {
    width: 60,
    height: 55,
  },
  labbbnnyteasInfoValueBox: {
    flex: 1,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    maxWidth: 110,
  },
  labbbnnyteasInfoValueText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },

  labbbnnyteasAttemptsRow: {
    width: '88%',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: -2,
  },
  labbbnnyteasAttemptsCard: {
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasAttemptsText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 14,
  },

  labbbnnyteasGrid: {
    width: '96%',
    alignSelf: 'center',
    marginTop: 18,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  labbbnnyteasDoorOuter: {
    width: '24%',
    aspectRatio: 0.69,
  },
  labbbnnyteasDoorOuterActive: {},
  labbbnnyteasDoorInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  labbbnnyteasDoorClosed: {
    width: '100%',
    height: '100%',
  },
  labbbnnyteasDoorBunny: {
    width: '92%',
    height: '85%',
  },

  labbbnnyteasBottomRowSingle: {
    width: '95%',
    alignSelf: 'center',
    marginTop: 18,
  },
  labbbnnyteasBottomBackBtn: {
    width: 67,
    height: 67,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomChooseBtn: {
    flex: 1,
    height: 67,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomChooseText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },

  labbbnnyteasResultCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  labbbnnyteasResultRabbitWrap: {
    width: 340,
    height: 340,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  labbbnnyteasResultBlur: {
    width: 320,
    height: 320,
    position: 'absolute',
  },
  labbbnnyteasResultRabbit: {
    width: 320,
    height: 320,
    top: 25,
    zIndex: 1,
  },
  labbbnnyteasResultPlatform: {
    bottom: 1,
    width: 240,
    height: 57,
  },
  labbbnnyteasResultStatsCard: {
    width: '85%',
    alignSelf: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 18,
    gap: 14,
  },
  labbbnnyteasStatRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasStatIconBox: {
    width: 58,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasStatIcon: {
    width: 42,
    height: 42,
  },
  labbbnnyteasStatValueBox: {
    width: 100,
    height: 58,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  labbbnnyteasStatValueText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 22,
  },
  labbbnnyteasCarrotEmoji: {
    fontSize: 26,
  },
  labbbnnyteasResultBottomRow: {
    flexDirection: 'row',
    width: '95%',
    alignSelf: 'center',
    gap: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
});

export default Labbbnnyteasrattentgam;
