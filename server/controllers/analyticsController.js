const User = require('../models/User');
const Food = require('../models/Food');

// Get user analytics
const getUserAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;

    // OPTIMIZATION 1: Use MongoDB aggregation instead of loading all meals
    const analyticsResult = await Food.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalMeals: { $sum: 1 },
          totalCalories: { $sum: '$nutritionalInfo.calories' },
          totalProtein: { $sum: '$nutritionalInfo.protein' },
          totalCarbs: { $sum: '$nutritionalInfo.carbs' },
          totalFat: { $sum: '$nutritionalInfo.fat' },
          categories: { $push: '$categories' },
          tags: { $push: '$tags' },
        },
      },
    ]);

    if (analyticsResult.length === 0) {
      return res.json({
        totalMeals: 0,
        averageCalories: 0,
        averageProtein: 0,
        averageCarbs: 0,
        averageFat: 0,
        mealTypes: {},
        tags: {},
      });
    }

    const aggregatedStats = analyticsResult[0];

    // Calculate averages
    const analytics = {
      totalMeals: aggregatedStats.totalMeals,
      averageCalories:
        Math.round((aggregatedStats.totalCalories / aggregatedStats.totalMeals) * 100) /
        100,
      averageProtein:
        Math.round((aggregatedStats.totalProtein / aggregatedStats.totalMeals) * 100) /
        100,
      averageCarbs:
        Math.round((aggregatedStats.totalCarbs / aggregatedStats.totalMeals) * 100) /
        100,
      averageFat:
        Math.round((aggregatedStats.totalFat / aggregatedStats.totalMeals) * 100) / 100,

      // OPTIMIZATION 2: Process category/tag counts more efficiently
      mealTypes: aggregatedStats.categories.flat().reduce((acc, category) => {
        acc[category] = (acc[category] || 0) + 1;
        return acc;
      }, {}),

      tags: aggregatedStats.tags.flat().reduce((acc, tag) => {
        acc[tag] = (acc[tag] || 0) + 1;
        return acc;
      }, {}),
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get meal analytics
const getMealAnalytics = async (req, res) => {
  try {
    const meals = await Food.find();

    // Calculate analytics
    const analytics = {
      totalMeals: meals.length,
      averageCalories:
        meals.reduce((acc, meal) => acc + meal.nutritionalInfo.calories, 0) /
          meals.length || 0,
      averageProtein:
        meals.reduce((acc, meal) => acc + meal.nutritionalInfo.protein, 0) /
          meals.length || 0,
      averageCarbs:
        meals.reduce((acc, meal) => acc + meal.nutritionalInfo.carbs, 0) /
          meals.length || 0,
      averageFat:
        meals.reduce((acc, meal) => acc + meal.nutritionalInfo.fat, 0) / meals.length ||
        0,
      mealTypes: meals.reduce((acc, meal) => {
        meal.categories.forEach(category => {
          acc[category] = (acc[category] || 0) + 1;
        });
        return acc;
      }, {}),
      tags: meals.reduce((acc, meal) => {
        meal.tags.forEach(tag => {
          acc[tag] = (acc[tag] || 0) + 1;
        });
        return acc;
      }, {}),
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUserAnalytics,
  getMealAnalytics,
};
