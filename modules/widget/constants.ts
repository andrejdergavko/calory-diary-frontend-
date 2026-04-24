export const TOTAL_CALORIES_WIDGET_NAME = 'TotalCalories';
export const COUNTER_WIDGET_NAME = 'Counter';
export const HELLO_WIDGET_NAME = 'Hello';

export const WIDGET_ADD_MEAL_PARAM = 'widgetAddMeal';

export const WIDGET_HOME_URI = 'exp+calory-diary-3://';
export const WIDGET_ADD_MEAL_URI = `${WIDGET_HOME_URI}?${WIDGET_ADD_MEAL_PARAM}=1`;

export const WIDGET_OPEN_URI_ACTION = 'OPEN_URI' as const;
export const WIDGET_OPEN_APP_ACTION = 'OPEN_APP' as const;
export const WIDGET_CLICK_ACTION = 'WIDGET_CLICK' as const;
