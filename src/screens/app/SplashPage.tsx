import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { useNavigation } from '@react-navigation/native';

export default function SplashPage() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    // TEMP: auth bypass, backend is not running right now
    navigation.replace('App');
  }, [navigation]);

  return (
    <View>
      <Text>Splash</Text>
    </View>
  );
}
