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
import { useRef } from 'react';
import { CloseIcon, Icon } from '../ui/icon';
import { useKeyboardHeight } from '@/shared/hooks/useKeyboardHeight';
import { useProcessMeal } from '@/modules/meal/hooks/useProcessMeal';
import { TextInput, TextInputProps } from 'react-native';

export const AddMealDrawer = ({
  showDrawer,
  setShowDrawer,
}: {
  showDrawer: boolean;
  setShowDrawer: (show: boolean) => void;
}) => {
  const textInputRef = useRef<TextInput | null>(null);
  const textValueRef = useRef('');

  const keyboardHeight = useKeyboardHeight();

  const { mutate: processMeal, isPending } = useProcessMeal({
    onSuccess: () => {
      setShowDrawer(false);
      textValueRef.current = '';
      textInputRef.current?.clear();
    },
  });

  const handleProcessMeal = () => {
    const trimmedText = textValueRef.current.trim();
    if (!trimmedText) return;
    processMeal({ text: trimmedText });
  };

  return (
    <Drawer
      isOpen={showDrawer}
      size="md"
      anchor="bottom"
      onClose={() => setShowDrawer(false)}
      initialFocusRef={textInputRef}
    >
      <DrawerBackdrop />
      <DrawerContent
        className="h-[410px]"
        style={[{ marginBottom: keyboardHeight }]}
      >
        <DrawerHeader className="mb-3">
          <Text className="text-[16px]">Расскажите про свой прием пищи </Text>
          <DrawerCloseButton>
            <Icon className="w-7 h-7" as={CloseIcon} />
          </DrawerCloseButton>
        </DrawerHeader>
        <DrawerBody keyboardShouldPersistTaps="handled">
          <Textarea className="w-full h-[200px]">
            <TextareaInput
              ref={textInputRef as React.Ref<TextInputProps | null>}
              placeholder=""
              onChangeText={(value) => {
                textValueRef.current = value;
              }}
            />
          </Textarea>

          <Button
            variant="solid"
            className="w-full h-[50px] mt-5"
            isDisabled={isPending}
            onPress={handleProcessMeal}
          >
            {isPending ? (
              <ButtonSpinner color="white" />
            ) : (
              <ButtonText>Добавить</ButtonText>
            )}
          </Button>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};
