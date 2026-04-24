import React from 'react';
import { Linking } from 'react-native';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { CounterWidget } from './counter-widget/CounterWidget';

import {
  COUNTER_WIDGET_NAME,
  HELLO_WIDGET_NAME,
  TOTAL_CALORIES_WIDGET_NAME,
} from './constants';
import { renderTotalCaloriesWidget } from './total-calories-widget/helpers';
import { HelloWidget } from './helo-widget/HeloWidget';
import { TotalCaloriesWidget } from './total-calories-widget/TotalCaloriesWidget';

const nameToWidget = {
  [HELLO_WIDGET_NAME]: HelloWidget,
  [COUNTER_WIDGET_NAME]: CounterWidget,
  [TOTAL_CALORIES_WIDGET_NAME]: TotalCaloriesWidget,
};

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const widgetInfo = props.widgetInfo;
  const Widget = nameToWidget[
    widgetInfo.widgetName as keyof typeof nameToWidget
  ] as any;

  switch (props.widgetAction) {
    case 'WIDGET_ADDED': {
      if (widgetInfo.widgetName === TOTAL_CALORIES_WIDGET_NAME) {
        await renderTotalCaloriesWidget(props);
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }
      break;
    }

    case 'WIDGET_UPDATE': {
      if (widgetInfo.widgetName === TOTAL_CALORIES_WIDGET_NAME) {
        await renderTotalCaloriesWidget(props);
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }

      break;
    }
    case 'WIDGET_RESIZED': {
      if (widgetInfo.widgetName === TOTAL_CALORIES_WIDGET_NAME) {
        await renderTotalCaloriesWidget(props);
      } else {
        props.renderWidget(<Widget {...widgetInfo} />);
      }
      break;
    }

    case 'WIDGET_DELETED':
      // Not needed for now
      break;

    case 'WIDGET_CLICK': {
      if (props.clickAction === 'OPEN_APP') {
        Linking.openURL('androidwidgetapp://home');
        break;
      } else if (props.clickAction === 'OPEN_URI') {
        Linking.openURL(props.clickActionData?.uri as string);
        break;
      }

      break;
    }

    default:
      break;
  }
}
