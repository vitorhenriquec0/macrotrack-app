import HomeHeader from '../../components/HomeHeader';
import MacroGrid from '@/components/MacroGrid';
import RecentMeals from '@/components/RecentMeals';
import { globalStyles } from '@/styles/global';
import { ScrollView, Text, View } from 'react-native';
import { getMeals, Meal } from '@/storage/meals';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import ShareButton from '@/components/ShareButton';
import CopyButton from '@/components/CopyButton';

export default function HomeScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
    console.log('Refeições carregadas: ', data);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroTrack</Text>
      <HomeHeader />
      <MacroGrid meals={meals}/>
      <View style={{flexDirection: 'row', gap: 10}}>
        <CopyButton meals={meals} />
        <ShareButton meals={meals} />
      </View>
      <RecentMeals meals={meals} onDelete={loadMeals} />
    </ScrollView>

    
  );
}