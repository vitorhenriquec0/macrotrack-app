import MealItem from "@/components/MealItem";
import { getMeals, Meal, clearAllMeals } from "@/storage/meals";
import { globalStyles } from "@/styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, View , TouchableOpacity} from "react-native";

export default function AllMealsScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  const loadMeals = async () => {
    const data = await getMeals();
    setMeals(data);
  };

  const handleClearAll = async () => {
    await clearAllMeals();
    loadMeals();
  }

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <View style={globalStyles.header}>
        <Text style={globalStyles.title}>Refeições</Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearButton}>Limpar tudo</Text>
        </TouchableOpacity>
      </View>
      
      <View style={{ marginTop: 30 }}>
        {meals.length === 0 ? (
          <Text style={globalStyles.empty}>Nenhuma refeição adicionada ainda.</Text>
        ) : (
          meals.map((meal) => (
            <MealItem 
              key={meal.id}
              id={meal.id}
              name={meal.name}
              calories={meal.calories}
              protein={meal.protein}
              carbs={meal.carbs}
              fat={meal.fat}
              onDelete={loadMeals}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = {
  clearButton: {
    backgroundColor: '#e65a5a',
    color: 'white',
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 40,
    fontFamily: 'Outfit_400Regular',
  },
};