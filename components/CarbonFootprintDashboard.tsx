'use client';

import { TrendingDown, TrendingUp, Zap, Car, Utensils } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './Card';
import { ProgressBar } from './ProgressBar';
import { formatCarbonFootprint, calculateCarbonReduction } from '../lib/utils';
import { SAMPLE_USER_DATA } from '../lib/constants';

export function CarbonFootprintDashboard() {
  const user = SAMPLE_USER_DATA;
  const currentFootprint = user.carbonScore;
  const previousFootprint = 15.2; // Mock previous month data
  const { percentage, trend } = calculateCarbonReduction(currentFootprint, previousFootprint);

  const categoryData = [
    {
      name: 'Energy',
      value: 5.8,
      icon: Zap,
      color: 'bg-yellow-500',
      percentage: (5.8 / currentFootprint) * 100,
    },
    {
      name: 'Transport',
      value: 4.2,
      icon: Car,
      color: 'bg-blue-500',
      percentage: (4.2 / currentFootprint) * 100,
    },
    {
      name: 'Food',
      value: 2.5,
      icon: Utensils,
      color: 'bg-green-500',
      percentage: (2.5 / currentFootprint) * 100,
    },
  ];

  return (
    <div className="space-y-4">
      {/* Main Carbon Score Card */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
        <CardContent className="text-center py-6">
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-green-800 mb-1">
              {formatCarbonFootprint(currentFootprint)}
            </h2>
            <p className="text-green-600 text-sm">Monthly Carbon Footprint</p>
          </div>
          
          <div className="flex items-center justify-center gap-2 mb-4">
            {trend === 'down' ? (
              <TrendingDown className="w-4 h-4 text-green-600" />
            ) : (
              <TrendingUp className="w-4 h-4 text-red-600" />
            )}
            <span className={`text-sm font-medium ${
              trend === 'down' ? 'text-green-600' : 'text-red-600'
            }`}>
              {percentage.toFixed(1)}% {trend === 'down' ? 'reduction' : 'increase'}
            </span>
            <span className="text-sm text-green-600">vs last month</span>
          </div>

          <div className="text-xs text-green-600">
            Keep it up! You&apos;re doing great for the planet 🌱
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Breakdown by Category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {categoryData.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-foreground/60" />
                    <span className="text-sm font-medium text-foreground">
                      {category.name}
                    </span>
                  </div>
                  <span className="text-sm text-foreground/60">
                    {formatCarbonFootprint(category.value)}
                  </span>
                </div>
                <ProgressBar
                  value={category.percentage}
                  color={category.color}
                  className="h-2"
                />
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
