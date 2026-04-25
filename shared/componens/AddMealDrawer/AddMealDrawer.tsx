import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerCloseButton,
} from '@/shared/componens/ui/drawer';
import { Text } from '@/shared/componens/ui/text';
import {
  Button,
  ButtonSpinner,
  ButtonText,
} from '@/shared/componens/ui/button';
import { Textarea, TextareaInput } from '@/shared/componens/ui/textarea';
import { useEffect, useRef } from 'react';
import { CloseIcon, Icon } from '../ui/icon';
import { useProcessMeal } from '@/modules/meal/hooks/useProcessMeal';
import {
  KeyboardAvoidingView,
  Platform,
  TextInput,
  TextInputProps,
} from 'react-native';
import { Box } from '../ui/box';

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

  return (
    <Drawer
      isOpen={showDrawer}
      anchor="bottom"
      onClose={() => setShowDrawer(false)}
    >
      <DrawerBackdrop />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
      >
        <Box>
          <DrawerContent
            className="h-[230px] rounded-t-[22px]"
            transition={{ type: 'timing', duration: 0 }}
          >
            <DrawerHeader className="mb-3">
              <Text className="text-[16px] pl-1">
                Расскажите про свой прием пищи
              </Text>
              <DrawerCloseButton>
                <Icon className="w-7 h-7" as={CloseIcon} />
              </DrawerCloseButton>
            </DrawerHeader>
            <DrawerBody keyboardShouldPersistTaps="handled" className="m-0">
              <Textarea className="w-full p-2 h-[100px] rounded-[18px]">
                <TextareaInput
                  ref={textInputRef as React.Ref<TextInputProps | null>}
                  onChangeText={(value) => {
                    textValueRef.current = value;
                  }}
                  autoFocus={true}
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
            </DrawerBody>
          </DrawerContent>
        </Box>
      </KeyboardAvoidingView>
    </Drawer>
  );
};
