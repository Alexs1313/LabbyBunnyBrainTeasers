// loader

import React, {useEffect, useRef} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import {Animated} from 'react-native';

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
    <View style={styles.labbbnnyteasrloderImageBackground}>
      <ScrollView
        contentContainerStyle={styles.labbbnnyteasrloderScrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.labbbnnyteasrloderWebviewDock}>
          <Animated.Image
            source={require('../../assets/iimg/labbbnnyteasrriddldr.png')}
            style={{
              transform: [
                {
                  scale: labbbnnyteasPulse.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.06],
                  }),
                },
              ],
              opacity: labbbnnyteasPulse.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1],
              }),
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default Labbbnnyteasrloder;

const styles = StyleSheet.create({
  labbbnnyteasrloderImageBackground: {
    flex: 1,
    backgroundColor: '#014237',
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
