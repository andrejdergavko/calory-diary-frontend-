import { Keyboard } from 'react-native';

import { useEffect, useState } from 'react';

export const useKeyboard = ({
  onKeyboardShow,
  onKeyboardHide,
}: {
  onKeyboardShow?: () => void;
  onKeyboardHide?: () => void;
}) => {
  const [keyboardHeight, setKeyboardHeight] = useState<number>();

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (event) => {
      setKeyboardHeight(event.endCoordinates.height);
      onKeyboardShow?.();
    });
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
      onKeyboardHide?.();
    });
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [onKeyboardShow, onKeyboardHide]);

  return { keyboardHeight };
};
