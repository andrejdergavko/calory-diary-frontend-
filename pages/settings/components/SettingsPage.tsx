import { VStack } from '@/shared/componens/ui/vstack';
import {
  FormControl as FormControlGluestack,
  FormControlLabel,
  FormControlLabelText,
} from '@/shared/componens/ui/form-control';
import { Box } from '@/shared/componens/ui/box';
import { Input, InputField } from '@/shared/componens/ui/input';

const FormControl = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => {
  return (
    <FormControlGluestack
      className="w-full flex flex-row gap-2 items-center"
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
};

export const SettingsPage = () => {
  return (
    <Box className="p-4 w-full ">
      <VStack space="lg">
        <FormControl label="Целевой обьем калорий (ккал)">
          <Input
            className="flex-1"
            variant="outline"
            size="md"
            isDisabled={false}
            isInvalid={false}
            isReadOnly={false}
          >
            <InputField type="text" />
          </Input>
        </FormControl>

        <FormControl label="Целевой обьем белка (г)">
          <Input
            className="flex-1"
            variant="outline"
            size="md"
            isDisabled={false}
            isInvalid={false}
            isReadOnly={false}
          >
            <InputField type="text" />
          </Input>
        </FormControl>

        <FormControl label="Целевой обьем жира (г)">
          <Input
            className="flex-1"
            variant="outline"
            size="md"
            isDisabled={false}
            isInvalid={false}
            isReadOnly={false}
          >
            <InputField type="text" />
          </Input>
        </FormControl>

        <FormControl label="Целевой обьем углеводов (г)">
          <Input
            className="flex-1"
            variant="outline"
            size="md"
            isDisabled={false}
            isInvalid={false}
            isReadOnly={false}
          >
            <InputField type="text" />
          </Input>
        </FormControl>
      </VStack>
    </Box>
  );
};
