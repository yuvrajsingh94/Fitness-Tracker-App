// src/data.js
export const getWeeklyData = () => {
  const workouts = JSON.parse(localStorage.getItem("workouts")) || [];

  // Create object for total volume (sets × reps × weight) per day
  const weeklyTotals = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };

  workouts.forEach((workout) => {
    const date = new Date(workout.date || workout.id);
    const day = date.toLocaleDateString("en-US", { weekday: "short" });
    const volume = workout.sets * workout.reps * workout.weight;
    if (weeklyTotals[day] !== undefined) {
      weeklyTotals[day] += volume;
    }
  });

  return Object.keys(weeklyTotals).map((day) => ({
    day,
    volume: weeklyTotals[day],
  }));
};
