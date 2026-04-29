'use client';
import { type ReactNode } from 'react';
import { ScrollView, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { X } from 'lucide-react-native';

import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from '@/shared/componens/ui/modal/index';
import {
  Button,
  ButtonSpinner,
  ButtonText,
} from '@/shared/componens/ui/button';
import {
  FormControl as FormControlGluestack,
  FormControlLabel,
  FormControlLabelText,
} from '@/shared/componens/ui/form-control';
import { Icon } from '@/shared/componens/ui/icon';
import { Input, InputField } from '@/shared/componens/ui/input';
import { FoodData } from '@/pages/home/components/DiaryTable/types';
import { useEditFoodEntry } from '../hooks/useEditFoodEntry';
import { cn } from '@gluestack-ui/utils/nativewind-utils';
import { Box } from '@/shared/componens/ui/box';
import { useKeyboard } from '@/shared/hooks/useKeyboardHeight';

const parseNumericValue = (value: string, fallback: number) => {
  if (!value.trim()) {
    return fallback;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

interface FormValues {
  name: string;
  calories: string;
  protein: string;
  fat: string;
  carbs: string;
  weight: string;
}

const mapFoodEntryToFormValues = (entry: FoodData): FormValues => ({
  name: entry.name ?? '',
  calories: entry.calories?.toString() ?? '',
  protein: entry.protein?.toString() ?? '',
  fat: entry.fat?.toString() ?? '',
  carbs: entry.carbs?.toString() ?? '',
  weight: entry.weight?.toString() ?? '',
});

const FormControl = ({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) => (
  <FormControlGluestack
    className={cn('w-full flex flex-row gap-2 items-center', className)}
    size="lg"
  >
    <FormControlLabel className="w-8/12">
      <FormControlLabelText className="text-typography-900 font-bold">
        {label}
      </FormControlLabelText>
    </FormControlLabel>
    {children}
  </FormControlGluestack>
);

interface EditFoodEntryModalProps {
  onClose: () => void;
  foodEntry: FoodData;
}

const EditFoodEntryModal = ({
  onClose,
  foodEntry,
}: EditFoodEntryModalProps) => {
  const { mutate: editFoodEntry, isPending: isEditing } =
    useEditFoodEntry(onClose);
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: mapFoodEntryToFormValues(foodEntry),
  });
  const { keyboardHeight } = useKeyboard({});

  const onSubmit = (values: FormValues) => {
    editFoodEntry({
      ...foodEntry,
      name: values.name.trim(),
      calories: parseNumericValue(values.calories, foodEntry.calories),
      protein: parseNumericValue(values.protein, foodEntry.protein),
      fat: parseNumericValue(values.fat, foodEntry.fat),
      carbs: parseNumericValue(values.carbs, foodEntry.carbs),
      weight: parseNumericValue(values.weight, foodEntry.weight),
    });
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      className="h-full"
      style={{ paddingBottom: keyboardHeight }}
    >
      <ModalBackdrop />

      <ModalContent size="sm" className="w-full h-full pt-16">
        <ModalHeader className="justify-between px-0 pb-5">
          <Text className="text-lg font-semibold text-typography-900">
            Редактировать запись
          </Text>
          <ModalCloseButton onPress={onClose} className="p-1">
            <Icon as={X} size="xl" className="text-typography-500" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody>
          <ScrollView className="w-full flex flex-col gap-4">
            <Box className="flex flex-col gap-4">
              <FormControl label="Название" className="flex-col  items-start">
                <Controller
                  control={control}
                  name="name"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        onChangeText={onChange}
                        placeholder="Название продукта"
                      />
                    </Input>
                  )}
                />
              </FormControl>

              <FormControl label="Вес (г)">
                <Controller
                  control={control}
                  name="weight"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        keyboardType="numeric"
                        onChangeText={(text) => onChange(text)}
                      />
                    </Input>
                  )}
                />
              </FormControl>

              <FormControl label="Калории (ккал)">
                <Controller
                  control={control}
                  name="calories"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        keyboardType="numeric"
                        onChangeText={(text) => onChange(text)}
                      />
                    </Input>
                  )}
                />
              </FormControl>

              <FormControl label="Белки (г)">
                <Controller
                  control={control}
                  name="protein"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        keyboardType="numeric"
                        onChangeText={(text) => onChange(text)}
                      />
                    </Input>
                  )}
                />
              </FormControl>

              <FormControl label="Жиры (г)">
                <Controller
                  control={control}
                  name="fat"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        keyboardType="numeric"
                        onChangeText={(text) => onChange(text)}
                      />
                    </Input>
                  )}
                />
              </FormControl>

              <FormControl label="Углеводы (г)">
                <Controller
                  control={control}
                  name="carbs"
                  render={({ field: { onChange, value } }) => (
                    <Input
                      className="flex-1"
                      variant="outline"
                      size="md"
                      isDisabled={isEditing}
                    >
                      <InputField
                        value={value}
                        keyboardType="numeric"
                        onChangeText={(text) => onChange(text)}
                      />
                    </Input>
                  )}
                />
              </FormControl>
            </Box>
          </ScrollView>
        </ModalBody>

        <ModalFooter className="gap-2 pt-2 pb-12">
          <Button
            size="md"
            variant="outline"
            action="secondary"
            onPress={onClose}
            disabled={isEditing}
            className="w-1/2"
          >
            <ButtonText>Отмена</ButtonText>
          </Button>
          <Button
            size="md"
            action="primary"
            onPress={handleSubmit(onSubmit)}
            disabled={isEditing}
            className="w-1/2"
          >
            {isEditing ? (
              <>
                <ButtonSpinner className="text-typography-0" />
                <ButtonText>Сохраняем</ButtonText>
              </>
            ) : (
              <ButtonText>Сохранить</ButtonText>
            )}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default EditFoodEntryModal;
