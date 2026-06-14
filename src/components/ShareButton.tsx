import { Ionicons } from '@expo/vector-icons';
import { Share, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Meal } from '@/storage/meals';
import { colors } from '@/styles/global';

type ShareButtonProps = {
  meals: Meal[];
};

export default function ShareButton({ meals }: ShareButtonProps) {
  const handleShare = async () => {
    const totals = meals.reduce(
      (acc, meal) => ({
        calories: acc.calories + meal.calories,
        protein: acc.protein + meal.protein,
        carbs: acc.carbs + meal.carbs,
        fat: acc.fat + meal.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );

    await Share.share({
      message: `Resumo Diário MacroTrack \n\nCalorias: ${totals.calories}\nProteínas: ${totals.protein}g\nCarboidratos: ${totals.carbs}g\nGorduras: ${totals.fat}g\n\nRefeições: ${meals.length} adicionados hoje`,
    });
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleShare}>
      <Ionicons name='share-outline' size={24} color={colors.primary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 16,  
  },
  text: {
    color: colors.primary,
    fontSize: 14,
  },
});