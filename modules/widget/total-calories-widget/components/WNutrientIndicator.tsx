'use no memo';

import { FlexWidget, SvgWidget, TextWidget } from 'react-native-android-widget';
import { getDonutChartSvgText } from '@/shared/componens/DonutChart/DonutChartSvgText';

const WNutrientIndicator = ({
  label,
  value,
  goal,
}: {
  label: string;
  value: number;
  goal: number;
}) => {
  const progress = Math.min(100, Math.round((value / goal) * 100));

  return (
    <FlexWidget
      style={{
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <FlexWidget
        style={{
          width: 28,
          height: 28,
          borderRadius: 14,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#04060D',
        }}
      >
        <SvgWidget
          svg={getDonutChartSvgText({
            progress,
            strokeWidth: 2,
            size: 26,
          })}
          style={{
            width: 26,
            height: 26,
          }}
        />
      </FlexWidget>
      <FlexWidget
        style={{
          flex: 1,
          justifyContent: 'center',
          marginLeft: 6,
        }}
      >
        <TextWidget
          text={label}
          style={{
            fontSize: 9,
            color: '#9CA3AF',
            letterSpacing: 1,
          }}
        />
        <FlexWidget
          style={{
            flexDirection: 'row',
          }}
        >
          <TextWidget
            text={`${Math.round(value)}`}
            style={{
              fontSize: 10,
              color: '#F1F5F9',
              fontWeight: '600',
            }}
          />
          <TextWidget
            text={`/${goal}`}
            style={{
              fontSize: 8,
              color: '#6B7280',
              fontWeight: '600',
            }}
          />
        </FlexWidget>
      </FlexWidget>
    </FlexWidget>
  );
};

export default WNutrientIndicator;
