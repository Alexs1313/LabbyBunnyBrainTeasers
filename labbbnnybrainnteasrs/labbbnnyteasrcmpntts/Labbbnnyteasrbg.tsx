import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';

const Labbbnnyteasrbg = ({children}: {children: React.ReactNode}) => {
  return (
    <View style={styles.labbbnnyteasrbgContainer}>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        showsVerticalScrollIndicator={false}>
        {children}
      </ScrollView>
    </View>
  );
};

export default Labbbnnyteasrbg;

const styles = StyleSheet.create({
  labbbnnyteasrbgContainer: {
    flex: 1,
    backgroundColor: '#014237',
  },
});
