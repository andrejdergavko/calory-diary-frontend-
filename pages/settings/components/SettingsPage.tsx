import { useState } from 'react';
import { VStack } from '@/shared/componens/ui/vstack';
import {
  FormControl as FormControlGluestack,
  FormControlLabel,
  FormControlLabelText,
} from '@/shared/componens/ui/form-control';
import { Box } from '@/shared/componens/ui/box';
import { Input, InputField } from '@/shared/componens/ui/input';
import { useMacroTargets } from '@/modules/macro-targets/hooks/useMacroTargets';
import { useSetMacroTargets } from '@/modules/macro-targets/hooks/useSetMacroTargets';
import { MacroTargets } from '@/modules/macro-targets/types';
import { useForm, Controller } from 'react-hook-form';
import { ButtonSpinner } from '@/shared/componens/ui/button';

const numericOnly = (value: string) => value.replace(/\D/g, '');

const FormControl = ({
  label,
  children,
  isLoading,
}: {
  label: string;
  children: React.ReactNode;
  isLoading?: boolean;
}) => {
  return (
    <FormControlGluestack
      className="w-full flex flex-row gap-2 items-center"
      size="lg"
    >
      <FormControlLabel className="w-8/12">
        <FormControlLabelText className="text-typography-900 font-bold">
          {label} {isLoading && <ButtonSpinner />}
        </FormControlLabelText>
      </FormControlLabel>
      {children}
    </FormControlGluestack>
  );
};

interface FormData {
  calories: string;
  protein: string;
  fat: string;
  carbs: string;
}

export const SettingsPage = () => {
  const { data: macroTargets } = useMacroTargets();
  const [savingFields, setSavingFields] = useState<(keyof MacroTargets)[]>([]);

  const { control } = useForm<FormData>({
    defaultValues: {
      calories: macroTargets?.calories?.toString() ?? '11',
      protein: macroTargets?.protein?.toString() ?? '0',
      fat: macroTargets?.fat?.toString() ?? '0',
      carbs: macroTargets?.carbs?.toString() ?? '0',
    },
  });

  const { mutate: saveMacroTargets } = useSetMacroTargets();

  const handleSaveMacroTargets = (field: keyof MacroTargets, value: string) => {
    setSavingFields((prev) => [...prev, field]);
    saveMacroTargets(
      { [field]: Number(value) },
      {
        onSettled: () =>
          setSavingFields((prev) => prev.filter((f) => f !== field)),
      },
    );
  };

  return (
    <Box className="p-4 w-full ">
      <VStack space="lg">
        <FormControl
          label="Целевой обьем калорий (ккал)"
          isLoading={savingFields.includes('calories')}
        >
          <Controller
            control={control}
            name="calories"
            render={({ field: { onChange, value } }) => (
              <Input
                className="flex-1"
                variant="outline"
                size="md"
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
              >
                <InputField
                  type="text"
                  keyboardType="numeric"
                  value={value}
                  onChangeText={(text) => onChange(numericOnly(text))}
                  onSubmitEditing={() =>
                    handleSaveMacroTargets('calories', value)
                  }
                  onBlur={() => handleSaveMacroTargets('calories', value)}
                />
              </Input>
            )}
          />
        </FormControl>

        <FormControl
          label="Целевой обьем белка (г)"
          isLoading={savingFields.includes('protein')}
        >
          <Controller
            control={control}
            name="protein"
            render={({ field: { onChange, value } }) => (
              <Input
                className="flex-1"
                variant="outline"
                size="md"
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
              >
                <InputField
                  type="text"
                  keyboardType="numeric"
                  value={value}
                  onChangeText={(text) => onChange(numericOnly(text))}
                  onSubmitEditing={() =>
                    handleSaveMacroTargets('protein', value)
                  }
                  onBlur={() => handleSaveMacroTargets('protein', value)}
                />
              </Input>
            )}
          />
        </FormControl>

        <FormControl
          label="Целевой обьем жира (г)"
          isLoading={savingFields.includes('fat')}
        >
          <Controller
            control={control}
            name="fat"
            render={({ field: { onChange, value } }) => (
              <Input
                className="flex-1"
                variant="outline"
                size="md"
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
              >
                <InputField
                  type="text"
                  keyboardType="numeric"
                  value={value}
                  onChangeText={(text) => onChange(numericOnly(text))}
                  onSubmitEditing={() => handleSaveMacroTargets('fat', value)}
                  onBlur={() => handleSaveMacroTargets('fat', value)}
                />
              </Input>
            )}
          />
        </FormControl>

        <FormControl
          label="Целевой обьем углеводов (г)"
          isLoading={savingFields.includes('carbs')}
        >
          <Controller
            control={control}
            name="carbs"
            render={({ field: { onChange, value } }) => (
              <Input
                className="flex-1"
                variant="outline"
                size="md"
                isDisabled={false}
                isInvalid={false}
                isReadOnly={false}
              >
                <InputField
                  type="text"
                  keyboardType="numeric"
                  value={value}
                  onChangeText={(text) => onChange(numericOnly(text))}
                  onSubmitEditing={() => handleSaveMacroTargets('carbs', value)}
                  onBlur={() => handleSaveMacroTargets('carbs', value)}
                />
              </Input>
            )}
          />
        </FormControl>
      </VStack>
    </Box>
  );
};
