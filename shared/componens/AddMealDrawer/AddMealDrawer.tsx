import {
  Button,
  ButtonSpinner,
  ButtonText,
} from '@/shared/componens/ui/button';
import { Textarea, TextareaInput } from '@/shared/componens/ui/textarea';
import { useEffect, useRef } from 'react';
import { useProcessMeal } from '@/modules/meal/hooks/useProcessMeal';
import { Keyboard, TextInput, TextInputProps } from 'react-native';
import { Box } from '../ui/box';
import { Pressable } from '../ui/pressable';
import { KeyboardStickyView } from 'react-native-keyboard-controller';
import { useKeyboard } from '@/shared/hooks/useKeyboardHeight';

export const AddMealDrawer = ({
  showDrawer,
  setShowDrawer,
  isProcessingMeal,
  setIsProcessingMeal,
}: {
  showDrawer: boolean;
  setShowDrawer: (show: boolean) => void;
  isProcessingMeal: boolean;
  setIsProcessingMeal: (isProcessing: boolean) => void;
}) => {
  const textInputRef = useRef<TextInput | null>(null);
  const textValueRef = useRef('');
  const { mutate: processMeal } = useProcessMeal({
    onSuccess: () => {
      setShowDrawer(false);
      textValueRef.current = '';
      textInputRef.current?.clear();
    },
    onSettled: () => setIsProcessingMeal(false),
  });
  useKeyboard({ onKeyboardHide: () => setShowDrawer(false) });

  useEffect(() => {
    if (showDrawer) {
      setTimeout(() => textInputRef.current?.focus(), 50);
      setTimeout(() => textInputRef.current?.focus(), 100);
      setTimeout(() => textInputRef.current?.focus(), 500);
    }
  }, [showDrawer]);

  const handleProcessMeal = () => {
    const trimmedText = textValueRef.current.trim();
    if (!trimmedText) return;
    setIsProcessingMeal(true);
    processMeal({ text: trimmedText });
    setShowDrawer(false);
  };

  if (!showDrawer) {
    return null;
  }

  return (
    <Box className="absolute inset-0 z-40 flex items-end">
      <Pressable
        className="absolute inset-0 bg-black/40"
        onPress={() => setShowDrawer(false)}
      />
      <KeyboardStickyView
        offset={{ closed: 0, opened: 0 }}
        className="w-full z-50 absolute bottom-0 bg-background-0 m-[-2px] rounded-t-[18px] p-4"
      >
        <Textarea className="w-full p-2 h-[100px] rounded-[18px] bg-white">
          <TextareaInput
            ref={textInputRef as React.Ref<TextInputProps | null>}
            onChangeText={(value) => {
              textValueRef.current = value;
            }}
            autoFocus={true}
            placeholder="Расскажите про свой прием пищи"
          />
        </Textarea>
        <Button
          variant="solid"
          className="w-full h-[50px] bg-background-900 mt-3 rounded-[18px]"
          isDisabled={isProcessingMeal}
          onPress={handleProcessMeal}
        >
          {isProcessingMeal ? (
            <ButtonSpinner color="white" />
          ) : (
            <ButtonText>Добавить</ButtonText>
          )}
        </Button>
      </KeyboardStickyView>
    </Box>
  );
};
