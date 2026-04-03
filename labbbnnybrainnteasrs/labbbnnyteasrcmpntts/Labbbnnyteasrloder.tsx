// loader

import React, {useEffect, useRef} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {Animated} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Labbbnnyteasrloder = () => {
  const navigation = useNavigation();
  const labbbnnyteasPulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const labbbnnyteasrloderTimer = setTimeout(() => {
      (navigation as any).replace('Labbbnnyteasonbrd');
    }, 6000);

    return () => clearTimeout(labbbnnyteasrloderTimer);
  }, [navigation]);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(labbbnnyteasPulse, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(labbbnnyteasPulse, {
          toValue: 0,
          duration: 850,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [labbbnnyteasPulse]);

  return (
    <LinearGradient
      colors={['rgba(2, 128, 67, 0.8)', 'rgb(1, 34, 29)']}
      style={styles.labbbnnyteasrloderImageBackground}>
      <ScrollView
        contentContainerStyle={styles.labbbnnyteasrloderScrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.labbbnnyteasrloderWebviewDock}>
          <Animated.Image
            source={require('../../assets/iimg/labbbnnytcicon.png')}
            style={[
              {width: 220, height: 220, borderRadius: 52},
              {
                transform: [
                  {
                    scale: labbbnnyteasPulse.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.06],
                    }),
                  },
                ],
              },
            ]}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default Labbbnnyteasrloder;

const styles = StyleSheet.create({
  labbbnnyteasrloderImageBackground: {
    flex: 1,
  },
  labbbnnyteasrloderScrollContent: {
    flexGrow: 1,
  },
  labbbnnyteasrloderWebviewDock: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});
