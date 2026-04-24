'use no memo';
import React from 'react';
import {
  FlexWidget,
  ImageWidget,
  TextWidget,
} from 'react-native-android-widget';
import { initialTotals } from './helpers';
import { Totals } from './types';

const dailyGoal = 2330;
const macroGoal = 100;

const nutrientMap = [
  { label: 'Белки', key: 'protein', color: '#3B82F6' },
  { label: 'Жиры', key: 'fat', color: '#F97316' },
  { label: 'Углеводы', key: 'carbs', color: '#22C55E' },
] as const;

const calculatePercentage = (value: number, goal: number) =>
  Math.min(100, Math.round((goal > 0 ? value / goal : 0) * 100));

export interface TotalCaloriesWidgetProps {
  totals?: Totals;
  loading?: boolean;
}

export function TotalCaloriesWidget({
  totals = initialTotals,
  loading = false,
}: TotalCaloriesWidgetProps) {
  const caloriesPercent = calculatePercentage(totals.calories, dailyGoal);

  const macroRows = nutrientMap.map((nutrient) => {
    const value = totals[nutrient.key];
    const percent = calculatePercentage(value, macroGoal);
    return {
      label: nutrient.label,
      value,
      percent,
      color: nutrient.color,
    };
  });

  const formattedCalories = totals.calories.toLocaleString('ru-RU');

  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        padding: 14,
        borderRadius: 24,
        backgroundColor: '#0F172A',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      clickAction="OPEN_APP"
    >
      <FlexWidget
        style={{
          width: 'match_parent',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <FlexWidget
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <ImageWidget
            image={require('../../../assets/images/icon.png')}
            imageWidth={18}
            imageHeight={18}
            radius={4}
          />
          <TextWidget
            text="Сводка111"
            style={{
              fontSize: 12,
              fontWeight: '600',
              color: '#E0E0E0',
              marginLeft: 6,
            }}
          />
        </FlexWidget>
        <TextWidget
          text={loading ? 'Обновляется...' : 'Сегодня'}
          style={{
            fontSize: 10,
            fontWeight: '500',
            color: '#A5B4FC',
            letterSpacing: 1,
          }}
        />
      </FlexWidget>

      <FlexWidget
        style={{
          width: 'match_parent',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          marginTop: 12,
        }}
      >
        <FlexWidget
          style={{
            width: 132,
            height: 132,
            borderRadius: 66,
            borderWidth: 4,
            borderColor: '#374151',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0A0B13',
          }}
        >
          <FlexWidget
            style={{
              width: 118,
              height: 118,
              borderRadius: 59,
              borderWidth: 2,
              borderColor: '#1F2937',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <TextWidget
              text="Ккал"
              style={{
                fontSize: 11,
                color: '#9CA3AF',
                fontWeight: '500',
                letterSpacing: 1.2,
              }}
            />
            <TextWidget
              text={formattedCalories}
              style={{
                fontSize: 32,
                fontWeight: '600',
                color: '#F8FAFC',
                marginTop: 2,
              }}
            />
            <TextWidget
              text={`/${dailyGoal.toLocaleString('ru-RU')}`}
              style={{
                fontSize: 10,
                fontWeight: '500',
                color: '#6B7280',
                letterSpacing: 0.5,
                marginTop: 2,
              }}
            />
          </FlexWidget>
        </FlexWidget>

        <FlexWidget
          style={{
            flex: 1,
            marginLeft: 10,
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {macroRows.map((row) => (
            <FlexWidget
              key={row.label}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 6,
              }}
            >
              <FlexWidget
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flex: 1,
                }}
              >
                <FlexWidget
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: 9,
                    borderWidth: 2,
                    borderColor: row.color,
                    marginRight: 8,
                  }}
                />
                <TextWidget
                  text={row.label}
                  style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#E5E7EB',
                  }}
                />
              </FlexWidget>
              <FlexWidget
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginLeft: 4,
                }}
              >
                <TextWidget
                  text={`${Math.round(row.value)} г`}
                  style={{
                    fontSize: 12,
                    fontWeight: '600',
                    color: '#F8FAFC',
                    marginRight: 6,
                  }}
                />
                <TextWidget
                  text={`${row.percent}%`}
                  style={{
                    fontSize: 11,
                    fontWeight: '500',
                    color: '#9CA3AF',
                  }}
                />
              </FlexWidget>
            </FlexWidget>
          ))}
        </FlexWidget>
      </FlexWidget>

      <FlexWidget
        style={{
          width: 'match_parent',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 6,
        }}
      >
        <TextWidget
          text={`${caloriesPercent}% цели`}
          style={{
            fontSize: 9,
            fontWeight: '600',
            color: '#9CA3AF',
          }}
        />
        <TextWidget
          text="Питание"
          style={{
            fontSize: 9,
            fontWeight: '600',
            color: '#9CA3AF',
            letterSpacing: 1,
          }}
        />
      </FlexWidget>
    </FlexWidget>
  );
}
