import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const Labbbnnyteasrbg = ({children}: {children: React.ReactNode}) => {
  return (
    <LinearGradient
      colors={['rgba(2, 128, 67, 0.8)', 'rgb(1, 34, 29)']}
      style={styles.labbbnnyteasrbgContainer}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </LinearGradient>
  );
};

export default Labbbnnyteasrbg;

const styles = StyleSheet.create({
  labbbnnyteasrbgContainer: {
    flex: 1,
  },
});
