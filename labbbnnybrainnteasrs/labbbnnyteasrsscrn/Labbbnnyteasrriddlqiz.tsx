import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {useNavigation, useRoute} from '@react-navigation/native';

import React, {useEffect, useMemo, useRef, useState} from 'react';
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

type LabbbnnyteasOptionKey = 'A' | 'B' | 'C';
type LabbbnnyteasCategoryId = 'smart' | 'nature' | 'fun';

type LabbbnnyteasSavedPhrase = {
  id: string;
  categoryId: LabbbnnyteasCategoryId;
  phrase: string;
  createdAt: number;
};

type LabbbnnyteasQuestion = {
  question: string;
  options: Record<LabbbnnyteasOptionKey, string>;
  correct: LabbbnnyteasOptionKey;
  phrase: string;
};

type LabbbnnyteasCategory = {
  id: LabbbnnyteasCategoryId;
  title: string;
  rabbitImage: ImageSourcePropType;
  questions: LabbbnnyteasQuestion[];
};

const LabbbnnyteasSavedPhrasesKey = 'labbbnnyteas_saved_phrases_v1';

const LabbbnnyteasPad2 = (n: number) => (n < 10 ? `0${n}` : `${n}`);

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

const LabbbnnyteasSavePhrase = async (
  categoryId: LabbbnnyteasCategoryId,
  phrase: string,
) => {
  const now = Date.now();
  const prev = await LabbbnnyteasLoadSaved();
  const exists = prev.some(
    p => p.categoryId === categoryId && p.phrase.trim() === phrase.trim(),
  );
  if (exists) {
    return;
  }
  const next: LabbbnnyteasSavedPhrase[] = [
    {id: `${categoryId}_${now}`, categoryId, phrase, createdAt: now},
    ...prev,
  ];
  await AsyncStorage.setItem(LabbbnnyteasSavedPhrasesKey, JSON.stringify(next));
};

const LabbbnnyteasRiddlesData: LabbbnnyteasCategory[] = [
  {
    id: 'smart',
    title: 'Smart Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb1.png'),
    questions: [
      {
        question: "What has keys, but doesn't open doors?",
        options: {A: 'Lock', B: 'Piano', C: 'Map'},
        correct: 'B',
        phrase: 'Your mind grows every time you use it.',
      },
      {
        question: 'What can be broken without touching?',
        options: {A: 'Glass', B: 'Promise', C: 'Stick'},
        correct: 'B',
        phrase: 'Thinking is your greatest advantage.',
      },
      {
        question: 'The more you take, the more you leave?',
        options: {A: 'Money', B: 'Footprints', C: 'Stones'},
        correct: 'B',
        phrase: 'Stay curious — answers come to those who ask.',
      },
      {
        question: "What has a head, but doesn't think?",
        options: {A: 'Man', B: 'Coin', C: 'Doll'},
        correct: 'B',
        phrase: 'Every problem has a solution. Keep looking.',
      },
      {
        question: 'What grows downwards?',
        options: {A: 'Tree', B: 'Roots', C: 'Grass'},
        correct: 'B',
        phrase: 'You are capable of more than you realize.',
      },
      {
        question: "What has one eye, but doesn't see?",
        options: {A: 'Needle', B: 'Camera', C: 'Bird'},
        correct: 'A',
        phrase: 'Focus brings clarity. Clarity brings results.',
      },
      {
        question: "What is always in front of you, but you can't see?",
        options: {A: 'Past', B: 'Future', C: 'Sun'},
        correct: 'B',
        phrase: 'Small insights lead to big progress.',
      },
      {
        question: 'What gets wetter when it dries?',
        options: {A: 'Towel', B: 'Sun', C: 'Wind'},
        correct: 'A',
        phrase: 'Your logic is your power. Trust it.',
      },
      {
        question: 'What can you hear but not see?',
        options: {A: 'Wind', B: 'Tree', C: 'Stone'},
        correct: 'A',
        phrase: 'The more you learn, the stronger you become.',
      },
      {
        question: 'What has many teeth but does not bite?',
        options: {A: 'Saw', B: 'Animal', C: 'Man'},
        correct: 'A',
        phrase: 'Keep challenging yourself. That’s how you grow.',
      },
    ],
  },
  {
    id: 'nature',
    title: 'Nature Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb2.png'),
    questions: [
      {
        question: 'What falls from the sky but does not break?',
        options: {A: 'Rain', B: 'Stone', C: 'Ice'},
        correct: 'A',
        phrase: 'Take your time. Growth is never rushed.',
      },
      {
        question: 'Who sleeps in winter?',
        options: {A: 'Bear', B: 'Bird', C: 'Fish'},
        correct: 'A',
        phrase: 'You are exactly where you need to be.',
      },
      {
        question: 'What shines during the day?',
        options: {A: 'Moon', B: 'Sun', C: 'Star'},
        correct: 'B',
        phrase: 'Calm mind, strong heart.',
      },
      {
        question: 'What has leaves but is not a book?',
        options: {A: 'Tree', B: 'Notebook', C: 'Newspaper'},
        correct: 'A',
        phrase: 'Let things flow naturally.',
      },
      {
        question: 'What flies without wings?',
        options: {A: 'Wind', B: 'Bird', C: 'Airplane'},
        correct: 'A',
        phrase: 'Balance is your true strength.',
      },
      {
        question: 'What grows after rain?',
        options: {A: 'Stone', B: 'Mushroom', C: 'Sand'},
        correct: 'B',
        phrase: 'Breathe in peace, breathe out stress.',
      },
      {
        question: 'What flows but has no legs?',
        options: {A: 'River', B: 'Man', C: 'Road'},
        correct: 'A',
        phrase: 'Every day is a new beginning.',
      },
      {
        question: 'Who has a shell?',
        options: {A: 'Turtle', B: 'Cat', C: 'Bird'},
        correct: 'A',
        phrase: 'Stay grounded, even when things change.',
      },
      {
        question: 'What changes shape but does not disappear?',
        options: {A: 'Water', B: 'Stone', C: 'Tree'},
        correct: 'A',
        phrase: 'You grow quietly, just like nature.',
      },
      {
        question: 'What blooms in spring?',
        options: {A: 'Flowers', B: 'Snow', C: 'Stone'},
        correct: 'A',
        phrase: 'Peace within brings strength outside.',
      },
    ],
  },
  {
    id: 'fun',
    title: 'Fun Labby',
    rabbitImage: require('../../assets/iimg/labbbnnyteasrrb3.png'),
    questions: [
      {
        question: 'What eats but has no mouth?',
        options: {A: 'Fire', B: 'Man', C: 'Cat'},
        correct: 'A',
        phrase: 'Smile more — it changes everything.',
      },
      {
        question: 'What has legs but does not walk?',
        options: {A: 'Table', B: 'Dog', C: 'Man'},
        correct: 'A',
        phrase: 'Don’t take life too seriously.',
      },
      {
        question: 'What runs but has no legs?',
        options: {A: 'Time', B: 'Cat', C: 'Water'},
        correct: 'A',
        phrase: 'Fun is part of the journey.',
      },
      {
        question: 'What is always hungry?',
        options: {A: 'Fire', B: 'Man', C: 'Bird'},
        correct: 'A',
        phrase: 'Laugh a little louder today.',
      },
      {
        question: 'What can be caught but not held?',
        options: {A: 'Cold', B: 'Ball', C: 'Cat'},
        correct: 'A',
        phrase: 'Enjoy the moment — that’s what matters.',
      },
      {
        question: 'What has arms but does not hug?',
        options: {A: 'Clock', B: 'Man', C: 'Robot'},
        correct: 'A',
        phrase: 'You’re doing better than you think.',
      },
      {
        question: 'What can fly without wings and cry without eyes?',
        options: {A: 'Cloud', B: 'Bird', C: 'Stone'},
        correct: 'A',
        phrase: 'Keep it light, keep it fun.',
      },
      {
        question: 'What has a tail but is not an animal?',
        options: {A: 'Comet', B: 'Cat', C: 'Dog'},
        correct: 'A',
        phrase: 'Happiness looks good on you.',
      },
      {
        question: 'What becomes bigger when you turn it over?',
        options: {A: 'Number 6', B: 'Cube', C: 'Stone'},
        correct: 'A',
        phrase: 'Play more, worry less.',
      },
      {
        question: 'What makes you laugh without words?',
        options: {A: 'Clown', B: 'Book', C: 'Tree'},
        correct: 'A',
        phrase: 'A good mood is your superpower.',
      },
    ],
  },
];

const Labbbnnyteasrriddlqiz = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = (route.params || {}) as {labbbnnyteasCategoryId?: string};
  const labbbnnyteasCategoryId = (params.labbbnnyteasCategoryId ||
    'smart') as LabbbnnyteasCategoryId;

  const labbbnnyteasCategory = useMemo(() => {
    return (
      LabbbnnyteasRiddlesData.find(c => c.id === labbbnnyteasCategoryId) ||
      LabbbnnyteasRiddlesData[0]
    );
  }, [labbbnnyteasCategoryId]);

  const [labbbnnyteasIndex, setLabbbnnyteasIndex] = useState(0);
  const labbbnnyteasQuestion =
    labbbnnyteasCategory.questions[labbbnnyteasIndex];

  const [labbbnnyteasSeconds, setLabbbnnyteasSeconds] = useState(15);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [labbbnnyteasSelected, setLabbbnnyteasSelected] =
    useState<LabbbnnyteasOptionKey | null>(null);
  const [labbbnnyteasSubmitted, setLabbbnnyteasSubmitted] = useState(false);
  const [labbbnnyteasCorrect, setLabbbnnyteasCorrect] = useState<
    boolean | null
  >(null);
  const [labbbnnyteasSaved, setLabbbnnyteasSaved] = useState(false);

  const labbbnnyteasReset = () => {
    setLabbbnnyteasSeconds(15);
    setLabbbnnyteasSelected(null);
    setLabbbnnyteasSubmitted(false);
    setLabbbnnyteasCorrect(null);
    setLabbbnnyteasSaved(false);
  };

  const labbbnnyteasStopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const labbbnnyteasStartTimer = () => {
    labbbnnyteasStopTimer();
    timerRef.current = setInterval(() => {
      setLabbbnnyteasSeconds(s => s - 1);
    }, 1000);
  };

  useEffect(() => {
    labbbnnyteasReset();
    labbbnnyteasStartTimer();
    return () => {
      labbbnnyteasStopTimer();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [labbbnnyteasCategoryId, labbbnnyteasIndex]);

  useEffect(() => {
    if (labbbnnyteasSubmitted) {
      return;
    }
    if (labbbnnyteasSeconds <= 0) {
      labbbnnyteasStopTimer();
      setLabbbnnyteasSubmitted(true);
      setLabbbnnyteasCorrect(false);
    }
  }, [labbbnnyteasSeconds, labbbnnyteasSubmitted]);

  const labbbnnyteasOnChoose = () => {
    if (!labbbnnyteasSelected || labbbnnyteasSubmitted) {
      return;
    }
    labbbnnyteasStopTimer();
    setLabbbnnyteasSubmitted(true);
    setLabbbnnyteasCorrect(
      labbbnnyteasSelected === labbbnnyteasQuestion.correct,
    );
  };

  const labbbnnyteasOnShare = async () => {
    const text =
      labbbnnyteasCorrect === true
        ? `I solved a riddle in ${labbbnnyteasCategory.title}!\n\nPhrase:\n${labbbnnyteasQuestion.phrase}`
        : `Not now, I tried a riddle in ${labbbnnyteasCategory.title}!\n\nRiddle:\n${labbbnnyteasQuestion.question}`;
    try {
      await Share.share({message: text});
    } catch {
      console.log('Error sharing');
    }
  };

  const labbbnnyteasOnSave = async () => {
    if (labbbnnyteasCorrect !== true || labbbnnyteasSaved) {
      return;
    }
    try {
      await LabbbnnyteasSavePhrase(
        labbbnnyteasCategory.id,
        labbbnnyteasQuestion.phrase,
      );
      setLabbbnnyteasSaved(true);
    } catch {
      // ignore
    }
  };

  const labbbnnyteasOnNextQuestion = () => {
    const last = labbbnnyteasCategory.questions.length - 1;
    if (labbbnnyteasIndex >= last) {
      navigation.goBack();
      return;
    }
    setLabbbnnyteasIndex(i => i + 1);
  };

  const labbbnnyteasOnRetry = () => {
    labbbnnyteasReset();
    labbbnnyteasStartTimer();
  };

  return (
    <Labbbnnyteasrbg>
      <View style={styles.labbbnnyteasContainer}>
        {!labbbnnyteasSubmitted ? (
          <>
            <View style={styles.labbbnnyteasTopRow}>
              <View style={styles.labbbnnyteasTopRabbitWrap}>
                <View style={styles.labbbnnyteasTopRabbitInner}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={styles.labbbnnyteasBlurBg}
                  />
                  <Image
                    source={require('../../assets/iimg/labbbnnyteariddllog.png')}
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
                  And here is the riddle, hurry up because there is not much
                  time
                </Text>
              </View>
            </View>

            <View style={styles.labbbnnyteasTimerRow}>
              <View style={styles.labbbnnyteasTimerIconWrap}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteartmr.png')}
                />
              </View>
              <View style={styles.labbbnnyteasTimerValueWrap}>
                <Text style={styles.labbbnnyteasTimerValueText}>
                  00:{LabbbnnyteasPad2(Math.max(0, labbbnnyteasSeconds))}
                </Text>
              </View>
            </View>

            <View style={styles.labbbnnyteasQuestionRow}>
              <View style={styles.labbbnnyteasQuestionRabbitWrap}>
                <View style={styles.labbbnnyteasQuestionRabbitInner}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={styles.labbbnnyteasBlurBg2}
                  />
                  <Image
                    source={labbbnnyteasCategory.rabbitImage}
                    style={styles.labbbnnyteasQuestionRabbit}
                    resizeMode="contain"
                  />
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                    style={styles.labbbnnyteasQuestionPlatform}
                  />
                </View>
              </View>

              <View style={styles.labbbnnyteasQuestionCard}>
                <Text style={styles.labbbnnyteasCategoryTitle}>
                  {labbbnnyteasCategory.title}
                </Text>
                <Text style={styles.labbbnnyteasQuestionText}>
                  {labbbnnyteasQuestion.question}
                </Text>
              </View>
            </View>

            <View style={styles.labbbnnyteasOptionsWrap}>
              {(
                Object.keys(
                  labbbnnyteasQuestion.options,
                ) as LabbbnnyteasOptionKey[]
              ).map(key => {
                const selected = labbbnnyteasSelected === key;
                return (
                  <Pressable
                    key={key}
                    onPress={() => setLabbbnnyteasSelected(key)}
                    style={styles.labbbnnyteasOptionRow}>
                    <View
                      style={[
                        styles.labbbnnyteasOptionSquareWrap,
                        selected && {borderColor: '#06C9A0'},
                      ]}>
                      {selected && (
                        <View
                          style={[
                            styles.labbbnnyteasOptionSquare,
                            selected && styles.labbbnnyteasOptionSquareSelected,
                          ]}
                        />
                      )}
                    </View>
                    <View
                      style={[
                        styles.labbbnnyteasOptionPill,
                        selected && {borderColor: '#06C9A0'},
                      ]}>
                      <Text style={styles.labbbnnyteasOptionText}>
                        {labbbnnyteasQuestion.options[key]}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.labbbnnyteasBottomRow}>
              <TouchableOpacity
                style={styles.labbbnnyteasBottomBackBtn}
                activeOpacity={0.85}
                onPress={() => navigation.goBack()}>
                <Image
                  source={require('../../assets/iimg/labbbnnyteariddbak.png')}
                />
              </TouchableOpacity>

              {labbbnnyteasSelected ? (
                <TouchableOpacity
                  style={styles.labbbnnyteasBottomChooseBtn}
                  activeOpacity={0.85}
                  onPress={labbbnnyteasOnChoose}>
                  <Text style={styles.labbbnnyteasBottomChooseText}>
                    Choose
                  </Text>
                </TouchableOpacity>
              ) : (
                <View style={styles.labbbnnyteasBottomChoosePlaceholder} />
              )}
            </View>
          </>
        ) : (
          <>
            <View style={styles.labbbnnyteasTopRow}>
              <View style={styles.labbbnnyteasTopRabbitWrap}>
                <View style={styles.labbbnnyteasTopRabbitInner}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={styles.labbbnnyteasBlurBg}
                  />
                  <Image
                    source={require('../../assets/iimg/labbbnnyteariddllog.png')}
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
                  Here are your results, I hope they please you.
                </Text>
              </View>
            </View>

            <View style={styles.labbbnnyteasResultCenter}>
              <View>
                <View style={styles.labbbnnyteasQuestionRabbitInner}>
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasobgblr.png')}
                    style={{width: 320, height: 320, position: 'absolute'}}
                  />
                  <Image
                    source={labbbnnyteasCategory.rabbitImage}
                    style={styles.labbbnnyteasResultRabbit}
                    resizeMode="contain"
                  />
                  <Image
                    source={require('../../assets/iimg/labbbnnyteasplatfrm.png')}
                    style={{bottom: 27, width: 240, height: 57}}
                  />
                </View>
              </View>
            </View>

            <View style={styles.labbbnnyteasResultCard}>
              {labbbnnyteasCorrect ? (
                <>
                  <Text style={styles.labbbnnyteasResultSmallText}>
                    You gave the correct answer, here is your phrase:
                  </Text>
                  <Text style={styles.labbbnnyteasResultPhraseText}>
                    {labbbnnyteasQuestion.phrase}
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.labbbnnyteasResultTitleBad}>Not now</Text>
                  <Text style={styles.labbbnnyteasResultSmallText}>
                    Unfortunately, you gave the wrong answer to the riddle, but
                    you can try again, I'm sure you'll succeed next time.
                  </Text>
                </>
              )}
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
                style={styles.labbbnnyteasBottomShareBtn}
                activeOpacity={0.85}
                onPress={labbbnnyteasOnShare}>
                <Text style={styles.labbbnnyteasBottomChooseText}>Share</Text>
              </TouchableOpacity>

              {labbbnnyteasCorrect ? (
                <TouchableOpacity
                  style={styles.labbbnnyteasBottomIconBtn}
                  activeOpacity={0.85}
                  onPress={labbbnnyteasOnSave}>
                  <Image
                    source={
                      labbbnnyteasSaved
                        ? require('../../assets/iimg/labbbnnytearsaved.png')
                        : require('../../assets/iimg/labbbnnyteasave.png')
                    }
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.labbbnnyteasBottomIconBtn}
                  activeOpacity={0.85}
                  onPress={labbbnnyteasOnRetry}>
                  <Image
                    source={require('../../assets/iimg/labbbnnytearest.png')}
                  />
                </TouchableOpacity>
              )}
            </View>
          </>
        )}
      </View>
    </Labbbnnyteasrbg>
  );
};

const styles = StyleSheet.create({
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
  labbbnnyteasTimerIconText: {
    fontSize: 18,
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
    alignItems: 'stretch',
    width: '88%',
    alignSelf: 'center',
  },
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
    bottom: 15,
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

  labbbnnyteasTimerRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 24,
    gap: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  labbbnnyteasTimerValueWrap: {
    minWidth: 92,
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
  labbbnnyteasQuestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    width: '100%',
    alignSelf: 'center',
    marginTop: 14,
    marginBottom: 5,
  },
  labbbnnyteasQuestionRabbitWrap: {
    width: 150,
    height: 150,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  labbbnnyteasQuestionRabbitInner: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  labbbnnyteasBlurBg2: {
    position: 'absolute',
    width: 100,
    height: 100,
  },
  labbbnnyteasQuestionRabbit: {
    width: 130,
    height: 130,
    top: 5,
    zIndex: 1,
  },
  labbbnnyteasQuestionPlatform: {
    bottom: 17,
    width: 117,
    height: 27,
  },
  labbbnnyteasQuestionCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 150,
    justifyContent: 'center',
  },
  labbbnnyteasCategoryTitle: {
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 8,
  },
  labbbnnyteasQuestionText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
  },
  labbbnnyteasOptionsWrap: {
    width: '97%',
    alignSelf: 'center',
    marginTop: 16,
    gap: 16,
  },
  labbbnnyteasOptionRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  labbbnnyteasOptionSquareWrap: {
    width: 67,
    height: 67,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#01241E',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasOptionSquare: {
    width: 48,
    height: 48,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#01241E',
    backgroundColor: '#014237',
  },
  labbbnnyteasOptionSquareSelected: {
    backgroundColor: '#06C9A0',
    borderColor: '#06C9A0',
  },
  labbbnnyteasOptionPill: {
    flex: 1,
    height: 67,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#01241E',
    backgroundColor: '#014237',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  labbbnnyteasOptionText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },

  labbbnnyteasBottomRow: {
    flexDirection: 'row',
    width: '97%',
    alignSelf: 'center',
    marginTop: 18,
    gap: 12,
    alignItems: 'center',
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
  labbbnnyteasBottomBackText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 24,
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
  labbbnnyteasBottomChoosePlaceholder: {
    flex: 1,
    height: 64,
  },

  labbbnnyteasResultCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  labbbnnyteasResultRabbit: {
    width: 320,
    height: 320,
    top: 25,
    zIndex: 1,
  },
  labbbnnyteasResultCard: {
    width: '88%',
    alignSelf: 'center',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 18,
    minHeight: 162,
  },
  labbbnnyteasResultTitleBad: {
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 8,
  },
  labbbnnyteasResultSmallText: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 14,
    lineHeight: 23,
    textAlign: 'center',
  },
  labbbnnyteasResultPhraseText: {
    marginTop: 10,
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 22,
    lineHeight: 30,
    textAlign: 'center',
  },
  labbbnnyteasResultBottomRow: {
    flexDirection: 'row',
    width: '97%',
    alignSelf: 'center',
    gap: 12,
    alignItems: 'center',
  },
  labbbnnyteasBottomShareBtn: {
    flex: 1,
    height: 67,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomIconBtn: {
    width: 64,
    height: 64,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomIconText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 22,
  },
  labbbnnyteasResultNextRow: {
    width: '88%',
    alignSelf: 'center',
    marginTop: 12,
  },
});

export default Labbbnnyteasrriddlqiz;
