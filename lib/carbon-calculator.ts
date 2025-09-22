import type { EnergyLog, FoodEntry, TransportEntry, CarbonFactors } from './types';

// Carbon emission factors (kg CO2e per unit)
export const CARBON_FACTORS: CarbonFactors = {
  energy: {
    grid: 0.5,    // kg CO2e per kWh (average grid electricity)
    solar: 0.05,  // kg CO2e per kWh (solar panels)
    wind: 0.02,   // kg CO2e per kWh (wind power)
  },
  transport: {
    car: 0.2,     // kg CO2e per km (average gasoline car)
    bus: 0.08,    // kg CO2e per km (public bus)
    train: 0.04,  // kg CO2e per km (electric train)
    bike: 0,      // kg CO2e per km (zero emissions)
    walk: 0,      // kg CO2e per km (zero emissions)
    plane: 0.25,  // kg CO2e per km (commercial flight)
  },
  food: {
    beef: 6.0,      // kg CO2e per serving (1/4 lb beef)
    pork: 2.9,      // kg CO2e per serving
    chicken: 1.6,   // kg CO2e per serving
    fish: 1.2,      // kg CO2e per serving
    vegetables: 0.4, // kg CO2e per serving
    dairy: 1.0,     // kg CO2e per serving (milk, cheese, etc.)
    grains: 0.6,    // kg CO2e per serving (rice, bread, etc.)
  },
};

/**
 * Calculate carbon impact for energy consumption
 */
export function calculateEnergyImpact(
  consumptionKWh: number,
  source: 'grid' | 'solar' | 'wind' | 'mixed' = 'grid'
): number {
  const factor = CARBON_FACTORS.energy[source] || CARBON_FACTORS.energy.grid;
  return consumptionKWh * factor;
}

/**
 * Calculate carbon impact for food consumption
 */
export function calculateFoodImpact(
  foodType: string,
  quantity: number
): number {
  const factor = CARBON_FACTORS.food[foodType as keyof typeof CARBON_FACTORS.food] || 1.0;
  return quantity * factor;
}

/**
 * Calculate carbon impact for transportation
 */
export function calculateTransportImpact(
  transportMode: string,
  distanceKm: number
): number {
  const factor = CARBON_FACTORS.transport[transportMode as keyof typeof CARBON_FACTORS.transport] || 0.2;
  return distanceKm * factor;
}

/**
 * Calculate total carbon footprint from logs
 */
export function calculateTotalFootprint(
  energyLogs: EnergyLog[],
  foodEntries: FoodEntry[],
  transportEntries: TransportEntry[],
  timeRange?: { start: Date; end: Date }
): {
  total: number;
  breakdown: {
    energy: number;
    food: number;
    transport: number;
  };
  logsCount: number;
} {
  let totalEnergy = 0;
  let totalFood = 0;
  let totalTransport = 0;
  let logsCount = 0;

  // Filter by time range if provided
  const filterByTime = (timestamp: Date) => {
    if (!timeRange) return true;
    return timestamp >= timeRange.start && timestamp <= timeRange.end;
  };

  // Calculate energy impact
  energyLogs
    .filter(log => filterByTime(log.timestamp))
    .forEach(log => {
      totalEnergy += log.carbonImpact;
      logsCount++;
    });

  // Calculate food impact
  foodEntries
    .filter(entry => filterByTime(entry.timestamp))
    .forEach(entry => {
      totalFood += entry.carbonImpactKgCO2e;
      logsCount++;
    });

  // Calculate transport impact
  transportEntries
    .filter(entry => filterByTime(entry.timestamp))
    .forEach(entry => {
      totalTransport += entry.carbonImpactKgCO2e;
      logsCount++;
    });

  const total = totalEnergy + totalFood + totalTransport;

  return {
    total,
    breakdown: {
      energy: totalEnergy,
      food: totalFood,
      transport: totalTransport,
    },
    logsCount,
  };
}

/**
 * Calculate carbon reduction percentage
 */
export function calculateReductionPercentage(
  currentFootprint: number,
  previousFootprint: number
): number {
  if (previousFootprint === 0) return 0;
  return ((previousFootprint - currentFootprint) / previousFootprint) * 100;
}

/**
 * Get carbon footprint trend
 */
export function getFootprintTrend(
  currentFootprint: number,
  previousFootprint: number
): 'up' | 'down' | 'stable' {
  const difference = currentFootprint - previousFootprint;
  const threshold = Math.max(previousFootprint * 0.01, 0.1); // 1% or 0.1 kg CO2e

  if (difference > threshold) return 'up';
  if (difference < -threshold) return 'down';
  return 'stable';
}

/**
 * Calculate monthly carbon footprint from user data
 */
export function calculateMonthlyFootprint(
  energyLogs: EnergyLog[],
  foodEntries: FoodEntry[],
  transportEntries: TransportEntry[],
  month: number,
  year: number
): {
  total: number;
  breakdown: {
    energy: number;
    food: number;
    transport: number;
  };
  dailyAverage: number;
  daysLogged: number;
} {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0); // Last day of month

  const { total, breakdown, logsCount } = calculateTotalFootprint(
    energyLogs,
    foodEntries,
    transportEntries,
    { start: startDate, end: endDate }
  );

  const daysInMonth = endDate.getDate();
  const dailyAverage = total / daysInMonth;

  // Count unique days with logs
  const loggedDays = new Set<string>();
  [...energyLogs, ...foodEntries, ...transportEntries]
    .filter(entry => {
      const entryDate = new Date(entry.timestamp);
      return entryDate >= startDate && entryDate <= endDate;
    })
    .forEach(entry => {
      const dateKey = new Date(entry.timestamp).toDateString();
      loggedDays.add(dateKey);
    });

  return {
    total,
    breakdown,
    dailyAverage,
    daysLogged: loggedDays.size,
  };
}

/**
 * Get carbon footprint insights and recommendations
 */
export function getFootprintInsights(
  currentFootprint: number,
  breakdown: { energy: number; food: number; transport: number }
): {
  insights: string[];
  recommendations: string[];
  topCategory: string;
} {
  const insights: string[] = [];
  const recommendations: string[] = [];

  // Determine top contributing category
  const categories = [
    { name: 'energy', value: breakdown.energy },
    { name: 'food', value: breakdown.food },
    { name: 'transport', value: breakdown.transport },
  ];

  categories.sort((a, b) => b.value - a.value);
  const topCategory = categories[0].name;

  // Generate insights based on footprint
  if (currentFootprint < 5) {
    insights.push("Excellent! Your carbon footprint is very low.");
  } else if (currentFootprint < 10) {
    insights.push("Good job! Your carbon footprint is below average.");
  } else if (currentFootprint < 20) {
    insights.push("Your carbon footprint is average. There's room for improvement.");
  } else {
    insights.push("Your carbon footprint is higher than average. Consider making changes.");
  }

  // Generate category-specific insights and recommendations
  if (breakdown.energy > breakdown.food && breakdown.energy > breakdown.transport) {
    insights.push("Energy consumption is your largest carbon contributor.");
    recommendations.push("Consider switching to renewable energy sources.");
    recommendations.push("Reduce energy usage by using LED bulbs and unplugging devices.");
  }

  if (breakdown.food > breakdown.energy && breakdown.food > breakdown.transport) {
    insights.push("Food consumption is your largest carbon contributor.");
    recommendations.push("Try reducing meat consumption, especially beef.");
    recommendations.push("Choose locally sourced and seasonal foods.");
  }

  if (breakdown.transport > breakdown.energy && breakdown.transport > breakdown.food) {
    insights.push("Transportation is your largest carbon contributor.");
    recommendations.push("Consider using public transport, biking, or walking.");
    recommendations.push("Carpool or use fuel-efficient vehicles when driving.");
  }

  // General recommendations
  if (currentFootprint > 10) {
    recommendations.push("Track your daily activities to identify reduction opportunities.");
    recommendations.push("Join community challenges to stay motivated.");
  }

  return {
    insights,
    recommendations,
    topCategory,
  };
}

/**
 * Calculate EcoCoins earned from carbon reduction
 */
export function calculateEcoCoinsEarned(
  baselineFootprint: number,
  actualFootprint: number,
  challengeReward?: number
): number {
  if (actualFootprint >= baselineFootprint) return 0;

  const reduction = baselineFootprint - actualFootprint;
  const baseReward = Math.floor(reduction * 10); // 10 EcoCoins per kg CO2e reduced

  return challengeReward || baseReward;
}

/**
 * Validate carbon calculation inputs
 */
export function validateCarbonInputs(
  type: 'energy' | 'food' | 'transport',
  data: Record<string, any>
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  switch (type) {
    case 'energy':
      if (!data.consumptionKWh || data.consumptionKWh <= 0) {
        errors.push('Energy consumption must be greater than 0');
      }
      if (!data.cost || data.cost < 0) {
        errors.push('Energy cost cannot be negative');
      }
      if (!['grid', 'solar', 'wind', 'mixed'].includes(data.source)) {
        errors.push('Invalid energy source');
      }
      break;

    case 'food':
      if (!data.quantity || data.quantity <= 0) {
        errors.push('Food quantity must be greater than 0');
      }
      if (!Object.keys(CARBON_FACTORS.food).includes(data.foodType)) {
        errors.push('Invalid food type');
      }
      break;

    case 'transport':
      if (!data.distanceKm || data.distanceKm <= 0) {
        errors.push('Distance must be greater than 0');
      }
      if (!Object.keys(CARBON_FACTORS.transport).includes(data.transportMode)) {
        errors.push('Invalid transport mode');
      }
      break;
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

