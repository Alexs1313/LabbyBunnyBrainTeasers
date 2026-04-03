import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation, useRoute} from '@react-navigation/native';
import React, {useEffect, useMemo, useState} from 'react';
import {
  Image,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from 'react-native';
import Labbbnnyteasrbg from '../labbbnnyteasrcmpntts/Labbbnnyteasrbg';

type LabbbnnyteasStory = {
  id: string;
  title: string;
  body: string;
  image: ImageSourcePropType;
};

const LabbbnnyteasFavStoriesKey = 'labbbnnyteas_fav_stories_v1';

const LabbbnnyteasStories: LabbbnnyteasStory[] = [
  {
    id: 'quiet-forest',
    title: 'Quiet Forest',
    body: `One evening, Labby walked into a quiet forest where everything felt different. The usual noise and rush disappeared, leaving only the soft rustle of leaves and a light breeze.
Labby stopped and simply sat down on the ground, not thinking about the riddles or the tasks.

Minutes passed slowly. At first, it felt strange to do nothing. But then, something changed.
The silence stopped being empty — it became calming.

Labby realized that not every moment needs to be filled with action.
Sometimes, the best thing you can do is pause, breathe, and just be.`,
    image: require('../../assets/iimg/labbbnnytestory1.png'),
  },
  {
    id: 'hard-riddle',
    title: 'The Hard Riddle',
    body: `One day, Labby found a riddle that looked simple at first, but no matter how hard he tried, the answer didn’t come.
He tried different ways, different thoughts, but everything led to the same confusion.

Frustrated, Labby decided to stop and take a walk.
He watched the sky, the trees, and let his thoughts settle.

When he returned, something felt different.
The riddle hadn't changed — but his mind had become clearer.

And suddenly, the answer appeared.
Labby smiled, understanding that sometimes stepping back is the smartest move.`,
    image: require('../../assets/iimg/labbbnnytestory2.png'),
  },
  {
    id: 'growing-slowly',
    title: 'Growing Slowly',
    body: `Labby planted a tiny seed in a small patch of soft earth near his home.
Every morning, he came back to check it, hoping to see something new.

Days passed, but nothing seemed to change.
It felt like the seed wasn't growing at all.

But Labby didn't give up. He kept watering it and waiting.

One quiet morning, a small green sprout finally appeared.
It was tiny, but it was real.

Labby realized that growth doesn't always happen where you can see it.
Sometimes, the most important changes happen quietly, beneath the surface.`,
    image: require('../../assets/iimg/labbbnnytestory3.png'),
  },
  {
    id: 'funny-day',
    title: 'A Funny Day',
    body: `Labby was walking quickly, thinking about his next adventure, when suddenly — he slipped on a carrot peel.
He tumbled into a pile of leaves, completely surprised.

For a moment, everything was still.
Then Labby started laughing.

It wasn't a perfect moment. It wasn't planned.
But it felt real and joyful.

Instead of feeling embarrassed, Labby stayed in the leaves for a while, smiling.
He realized that not every mistake needs to feel bad.

Sometimes, unexpected moments become the happiest ones.`,
    image: require('../../assets/iimg/labbbnnytestory4.png'),
  },
  {
    id: 'little-light',
    title: 'The Little Light',
    body: `One night, Labby noticed a small light glowing far away in the dark.
Curious, he decided to follow it.

The path wasn't clear, and the light wasn't very bright.
But it was enough to guide each step forward.

After a while, Labby discovered it was just a tiny firefly.
Not something big or powerful — just small and gentle.

Still, it had helped him find the way.

Labby understood that you don't always need a big solution.
Sometimes, even the smallest light is enough to move forward.`,
    image: require('../../assets/iimg/labbbnnytestory5.png'),
  },
  {
    id: 'rainy-thoughts',
    title: 'Rainy Thoughts',
    body: `As Labby walked home, the sky suddenly turned gray, and rain began to fall.
At first, he tried to walk faster to escape it.

But the rain did not stop.

So Labby slowed down.
He listened to the sound of drops hitting the ground, leaves, and water.

Step by step, something changed.
The rain stopped feeling like a problem.

It became part of the moment — calm, steady, and peaceful.

Labby realized that not everything needs to be avoided.
Some things are meant to be experienced.`,
    image: require('../../assets/iimg/labbbnnytestory6.png'),
  },
  {
    id: 'carrot-choice',
    title: 'The Carrot Choice',
    body: `One day, Labby found two carrots on the ground — one big and one small.
Naturally, the big one looked more tempting.

He picked it up and held it for a moment.

But then he noticed a friend nearby who didn't have anything.
Without thinking too much, Labby gave the big carrot away and kept the small one.

The small carrot tasted just as good.
But the feeling inside was even better.

Labby smiled, realizing that sometimes the best choice isn't about getting more —
it's about sharing.`,
    image: require('../../assets/iimg/labbbnnytestory7.png'),
  },
];

const LabbbnnyteasLoadFav = async (): Promise<string[]> => {
  const raw = await AsyncStorage.getItem(LabbbnnyteasFavStoriesKey);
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

const LabbbnnyteasSaveFav = async (ids: string[]) => {
  await AsyncStorage.setItem(LabbbnnyteasFavStoriesKey, JSON.stringify(ids));
};

const Labbbnnyteastorydet = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const params = (route.params || {}) as {labbbnnyteasStoryId?: string};
  const labbbnnyteasStoryId = params.labbbnnyteasStoryId || 'quiet-forest';

  const story = useMemo(() => {
    return (
      LabbbnnyteasStories.find(s => s.id === labbbnnyteasStoryId) ||
      LabbbnnyteasStories[0]
    );
  }, [labbbnnyteasStoryId]);

  const [labbbnnyteasFav, setLabbbnnyteasFav] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const ids = await LabbbnnyteasLoadFav();
      if (!cancelled) {
        setLabbbnnyteasFav(ids.includes(labbbnnyteasStoryId));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [labbbnnyteasStoryId]);

  const labbbnnyteasonToggleFav = async () => {
    try {
      const ids = await LabbbnnyteasLoadFav();
      const next = ids.includes(story.id)
        ? ids.filter(x => x !== story.id)
        : [story.id, ...ids];
      await LabbbnnyteasSaveFav(next);
      setLabbbnnyteasFav(next.includes(story.id));
    } catch {
      console.log('fav error');
    }
  };

  const labbbnnyteasonShare = async () => {
    try {
      await Share.share({message: `${story.title}\n\n${story.body}`});
    } catch {
      console.log('share error');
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
                source={require('../../assets/iimg/labbbnnytestory.png')}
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
              Here are my stories. Read them with delight because I worked very
              hard when I wrote them.
            </Text>
          </View>
        </View>

        <View style={styles.labbbnnyteasCard}>
          <View style={{paddingHorizontal: 11, paddingVertical: 7}}>
            <Image source={story.image} style={styles.labbbnnyteasImage} />
          </View>
          <Text style={styles.labbbnnyteasTitle}>{story.title}</Text>
          <Text style={styles.labbbnnyteasBody}>{story.body}</Text>
        </View>

        <View style={styles.labbbnnyteasBottomRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.goBack()}
            style={styles.labbbnnyteasBottomBtnSmall}>
            <Image
              source={require('../../assets/iimg/labbbnnyteariddbak.png')}
            />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={labbbnnyteasonShare}
            style={styles.labbbnnyteasBottomBtnBig}>
            <Text style={styles.labbbnnyteasBottomBtnBigText}>Share</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={labbbnnyteasonToggleFav}
            style={styles.labbbnnyteasBottomBtnSmall}>
            <Image
              source={
                labbbnnyteasFav
                  ? require('../../assets/iimg/labbbnnytesliked.png')
                  : require('../../assets/iimg/labbbnnytelike.png')
              }
            />
          </TouchableOpacity>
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
    paddingBottom: 110,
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

  labbbnnyteasCard: {
    width: '95%',
    alignSelf: 'center',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#07B98F',
    backgroundColor: '#014237',
    overflow: 'hidden',
    paddingBottom: 18,
  },
  labbbnnyteasImage: {
    width: '100%',
    height: 155,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#07B98F',
  },
  labbbnnyteasTitle: {
    color: '#E6B30A',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 30,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  labbbnnyteasBody: {
    color: '#FFFFFF',
    fontFamily: 'NotoSans-Regular',
    fontSize: 12,
    lineHeight: 20,
    textAlign: 'center',
    paddingHorizontal: 6,
  },
  labbbnnyteasBottomRow: {
    flexDirection: 'row',
    width: '93%',
    alignSelf: 'center',
    marginTop: 18,
    gap: 12,
    alignItems: 'center',
  },
  labbbnnyteasBottomBtnSmall: {
    width: 64,
    height: 64,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomBtnSmallText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 26,
  },
  labbbnnyteasBottomBtnBig: {
    flex: 1,
    height: 64,
    borderRadius: 15,
    backgroundColor: '#E6B30A',
    borderWidth: 1,
    borderColor: '#967302',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labbbnnyteasBottomBtnBigText: {
    color: '#000000',
    fontFamily: 'NotoSans-SemiBold',
    fontSize: 20,
  },
});

export default Labbbnnyteastorydet;
