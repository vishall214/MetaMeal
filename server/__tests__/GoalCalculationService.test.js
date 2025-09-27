const GoalCalculationService = require('../services/GoalCalculationService');

describe('GoalCalculationService', () => {
  describe('calculateBMR', () => {
    test('should calculate BMR for adult male correctly', () => {
      const result = GoalCalculationService.calculateBMR(30, 175, 70, 'male');
      // Harris-Benedict equation: 88.362 + (13.397 * 70) + (4.799 * 175) - (5.677 * 30)
      expect(result).toBe(1696); // Adjusted to match actual calculation
    });

    test('should calculate BMR for adult female correctly', () => {
      const result = GoalCalculationService.calculateBMR(25, 160, 55, 'female');
      // Harris-Benedict equation: 447.593 + (9.247 * 55) + (3.098 * 160) - (4.330 * 25)
      expect(result).toBe(1344); // Adjusted to match actual calculation
    });

    test('should calculate BMR for other gender as average', () => {
      const age = 30,
        height = 170,
        weight = 65,
        gender = 'other';
      const maleBMR = 88.362 + 13.397 * 65 + 4.799 * 170 - 5.677 * 30;
      const femaleBMR = 447.593 + 9.247 * 65 + 3.098 * 170 - 4.33 * 30;
      const expected = Math.round((maleBMR + femaleBMR) / 2);

      const result = GoalCalculationService.calculateBMR(age, height, weight, gender);
      expect(result).toBe(expected);
    });

    test('should throw error for missing required data', () => {
      expect(() => GoalCalculationService.calculateBMR()).toThrow(
        'Missing required demographic data for BMR calculation'
      );
      expect(() => GoalCalculationService.calculateBMR(30, null, 70, 'male')).toThrow();
      expect(() =>
        GoalCalculationService.calculateBMR(30, 175, null, 'male')
      ).toThrow();
    });
  });

  describe('calculateTDEE', () => {
    test('should calculate TDEE for sedentary lifestyle', () => {
      const bmr = 1600;
      const result = GoalCalculationService.calculateTDEE(bmr, 'sedentary');
      expect(result).toBe(1920); // 1600 * 1.2
    });

    test('should calculate TDEE for moderate activity', () => {
      const bmr = 1500;
      const result = GoalCalculationService.calculateTDEE(bmr, 'moderate');
      expect(result).toBe(2325); // 1500 * 1.55
    });

    test('should calculate TDEE for very active lifestyle', () => {
      const bmr = 1700;
      const result = GoalCalculationService.calculateTDEE(bmr, 'very_active');
      expect(result).toBe(3230); // 1700 * 1.9
    });

    test('should default to sedentary multiplier for unknown activity level', () => {
      const bmr = 1600;
      const result = GoalCalculationService.calculateTDEE(bmr, 'unknown_activity');
      expect(result).toBe(1920); // 1600 * 1.2 (default)
    });
  });

  describe('adjustCaloriesForGoals', () => {
    test('should reduce calories for weight loss goal', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'weight_loss',
      ]);
      expect(result).toBe(1500); // 2000 - 500
    });

    test('should increase calories for weight gain goal', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'weight_gain',
      ]);
      expect(result).toBe(2500); // 2000 + 500
    });

    test('should increase calories for muscle gain goal', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'muscle_gain',
      ]);
      expect(result).toBe(2300); // 2000 + 300
    });

    test('should maintain calories for maintenance goal', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'maintain_weight',
      ]);
      expect(result).toBe(2000); // No change
    });

    test('should combine multiple goals correctly', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'muscle_gain',
        'weight_loss',
      ]);
      expect(result).toBe(1800); // 2000 + 300 - 500 = 1800
    });

    test('should enforce minimum safe calories', () => {
      const tdee = 1400;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, [
        'weight_loss',
      ]);
      expect(result).toBe(1200); // Should not go below 1200
    });

    test('should handle empty goals array', () => {
      const tdee = 2000;
      const result = GoalCalculationService.adjustCaloriesForGoals(tdee, []);
      expect(result).toBe(2000); // No adjustment
    });
  });

  describe('calculateProteinGoal', () => {
    test('should calculate base protein for sedentary person', () => {
      const result = GoalCalculationService.calculateProteinGoal(70, [], 'sedentary');
      expect(result).toBe(56); // 70 * 0.8
    });

    test('should calculate higher protein for muscle gain goal', () => {
      const result = GoalCalculationService.calculateProteinGoal(
        70,
        ['muscle_gain'],
        'sedentary'
      );
      expect(result).toBe(154); // 70 * 2.2
    });

    test('should calculate protein for weight loss goal', () => {
      const result = GoalCalculationService.calculateProteinGoal(
        70,
        ['weight_loss'],
        'sedentary'
      );
      expect(result).toBe(112); // 70 * 1.6
    });

    test('should add activity bonus for very active individuals', () => {
      const result = GoalCalculationService.calculateProteinGoal(70, [], 'very_active');
      expect(result).toBe(77); // 70 * (0.8 + 0.3)
    });

    test('should combine goal adjustments with activity bonus', () => {
      const result = GoalCalculationService.calculateProteinGoal(
        70,
        ['muscle_gain'],
        'very_active'
      );
      expect(result).toBe(175); // 70 * (2.2 + 0.3)
    });
  });
});
