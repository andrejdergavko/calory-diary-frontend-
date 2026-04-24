'use client';

import { useEffect } from 'react';
import { Linking } from 'react-native';
import { WIDGET_ADD_MEAL_PARAM } from '@/modules/widget/constants';

const parseWidgetAddMeal = (url?: string | null) => {
  if (!url) {
    return false;
  }

  try {
    const parsedUrl = new URL(url);
    const widgetParam = parsedUrl.searchParams.get(WIDGET_ADD_MEAL_PARAM);
    return widgetParam === '1' || widgetParam === 'true';
  } catch (error) {
    console.warn('[useWidgetAddMealDeepLink] Failed to parse deep link URL', url, error);
    return false;
  }
};

export const useWidgetAddMealDeepLink = (onAddMeal: () => void) => {
  useEffect(() => {
    const handleUrl = ({ url }: { url: string }) => {
      if (parseWidgetAddMeal(url)) {
        onAddMeal();
      }
    };

    void Linking.getInitialURL().then((url) => {
      if (parseWidgetAddMeal(url)) {
        onAddMeal();
      }
    });

    const subscription = Linking.addEventListener('url', handleUrl);

    return () => {
      subscription.remove();
    };
  }, [onAddMeal]);
};
