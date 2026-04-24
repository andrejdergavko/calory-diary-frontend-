'use no memo';
import {
  FlexWidget,
  OverlapWidget,
  SvgWidget,
  TextWidget,
} from 'react-native-android-widget';
import { getDonutChartSvgText } from '@/shared/componens/DonutChart/DonutChartSvgText';

type WCaloriesIndicatorProps = {
  calories: number;
  goal: number;
};

const WCaloriesIndicator = ({ calories, goal }: WCaloriesIndicatorProps) => {
  const progress =
    goal > 0 ? Math.min(100, Math.round((calories / goal) * 100)) : 0;
  const formattedCalories = Math.round(calories).toLocaleString('ru-RU');
  const formattedGoal = Math.round(goal).toLocaleString('ru-RU');

  return (
    <OverlapWidget>
      <FlexWidget
        style={{
          width: 'match_parent',
          height: 'match_parent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SvgWidget
          svg={getDonutChartSvgText({
            progress,
            strokeWidth: 3,
            size: 88,
          })}
          style={{
            width: 88,
            height: 88,
          }}
        />
      </FlexWidget>

      <FlexWidget
        style={{
          width: 'match_parent',
          height: 'match_parent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <TextWidget
          text="Ккал"
          style={{
            fontSize: 10,
            color: '#9CA3AF',
            letterSpacing: 0.5,
          }}
        />
        <TextWidget
          text={formattedCalories}
          style={{
            fontSize: 18,
            color: '#F1F5F9',
            fontWeight: '600',
          }}
        />
        <TextWidget
          text={`/${formattedGoal}`}
          style={{
            fontSize: 10,
            color: '#6B7280',
            letterSpacing: 0.5,
          }}
        />
      </FlexWidget>
    </OverlapWidget>
  );
};

export default WCaloriesIndicator;
