import { useMemo, useState } from "react";

export const ACTIVITY_OPTIONS = [
  { value: "sedentary", label: "Хөдөлгөөн багатай", multiplier: 1.2 },
  { value: "light", label: "Хөнгөн идэвх (7 хоногт 1-3 удаа)", multiplier: 1.375 },
  { value: "moderate", label: "Дунд идэвх (7 хоногт 3-5 удаа)", multiplier: 1.55 },
  { value: "active", label: "Идэвхтэй (7 хоногт 6-7 удаа)", multiplier: 1.725 },
  { value: "very-active", label: "Маш идэвхтэй (өдөр бүр)", multiplier: 1.9 },
];

export const GOAL_OPTIONS = [
  { value: "lose", label: "Жин хасах", adjustment: -500 },
  { value: "maintain", label: "Жинг тогтвортой барих", adjustment: 0 },
  { value: "gain", label: "Жин нэмэх", adjustment: 300 },
];

function calculateBmr(input) {
  const { gender, weight, height, age } = input;
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  }
  return 10 * weight + 6.25 * height - 5 * age - 161;
}

function bmiCategory(bmi) {
  if (bmi < 18.5) return "Туранхай";
  if (bmi < 25) return "Хэвийн";
  if (bmi < 30) return "Илүүдэл жинтэй";
  return "Таргалалттай";
}

export function useCalorieCalculator() {
  const [input, setInput] = useState({
    gender: "female",
    age: 25,
    height: 165,
    weight: 60,
    activity: "moderate",
    goal: "maintain",
  });

  const [hasCalculated, setHasCalculated] = useState(false);

  const result = useMemo(() => {
    if (!hasCalculated) return null;

    const bmr = Math.round(calculateBmr(input));
    const activity = ACTIVITY_OPTIONS.find((o) => o.value === input.activity);
    const goal = GOAL_OPTIONS.find((o) => o.value === input.goal);
    const tdee = Math.round(bmr * activity.multiplier);
    const targetCalories = Math.round(tdee + goal.adjustment);
    const heightMeters = input.height / 100;
    const bmi = +(input.weight / (heightMeters * heightMeters)).toFixed(1);

    const protein = Math.round((targetCalories * 0.3) / 4);
    const carbs = Math.round((targetCalories * 0.4) / 4);
    const fat = Math.round((targetCalories * 0.3) / 9);

    return {
      bmr,
      tdee,
      targetCalories,
      bmi,
      bmiLabel: bmiCategory(bmi),
      protein,
      carbs,
      fat,
    };
  }, [input, hasCalculated]);

  const update = (key, value) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  const calculate = () => setHasCalculated(true);
  const reset = () => {
    setHasCalculated(false);
  };

  return { input, update, result, calculate, reset, hasCalculated };
}
