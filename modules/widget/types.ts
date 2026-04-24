import {
  COUNTER_WIDGET_NAME,
  HELLO_WIDGET_NAME,
  TOTAL_CALORIES_WIDGET_NAME,
} from './constants';

export type WidgetName =
  | typeof COUNTER_WIDGET_NAME
  | typeof HELLO_WIDGET_NAME
  | typeof TOTAL_CALORIES_WIDGET_NAME;
