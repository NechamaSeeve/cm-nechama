import { BaseSyntheticEvent } from "react";
import { FieldValues, UseFormSetError } from "react-hook-form";
import signUpSchema, { SignUpFormData } from "@/schemas/signupSchema";
import { useTranslations } from "next-intl";
import useZodForm from "@/hooks/useZodForm";
import Card from "@/components/Card";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import ControlledCheckbox from "@/components/controlledInputs/ControlledCheckbox";
import Link from "@/components/Link";
import Button from "@/components/Button";

type ExtendedSubmitHandler<T extends FieldValues> = (
  data: T,
  setError: UseFormSetError<T>,
  event?: BaseSyntheticEvent<object, unknown, unknown> | undefined
) => unknown | Promise<unknown>;

export interface SignupFormProps {
  onSubmit: ExtendedSubmitHandler<SignUpFormData>;
}

export const SignupForm = ({ onSubmit }: SignupFormProps) => {
  const t = useTranslations();

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting }
  } = useZodForm(signUpSchema);

  const handleSubmitForm = handleSubmit(data => onSubmit(data, setError));

  return (
    <form onSubmit={handleSubmitForm} className='w-full'>
      <div className='flex items-center justify-center px-4 md:px-0'>
        <Card variant='form'>
          <h2 className='text-title w-full text-white'>{t("common.signup")}</h2>

          <div className='relative flex w-full items-center gap-4'>
            <ControlledTextInput
              name='email'
              defaultValue=''
              control={control}
              placeholder={t("common.emailPlaceholder")}
              disabled={isSubmitting}
              className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
            />
          </div>
          <div className='relative flex w-full items-center gap-4'>
            <ControlledTextInput
              name='password'
              type='password'
              defaultValue=''
              control={control}
              placeholder={t("common.passwordPlaceholder")}
              disabled={isSubmitting}
              className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
            />
          </div>
          <div className='relative flex w-full items-center gap-4'>
            <ControlledTextInput
              name='repeatPassword'
              type='password'
              defaultValue=''
              control={control}
              placeholder={t("common.confirmPasswordPlaceholder")}
              disabled={isSubmitting}
              className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
            />
          </div>

          <div className='flex flex-col gap-2'>
            <ControlledCheckbox
              name='consent'
              control={control}
              label={
                <div className='font-sm'>
                  {t("common.consentLabel")}{" "}
                  <Link href='/terms-and-policy' className='text-primary font-sm underline'>
                    {t("common.termsLinkText")}
                  </Link>
                </div>
              }
              disabled={isSubmitting}
            />
          </div>

          <Button variant='contained' color='primary' disabled={isSubmitting} type='submit'>
            {isSubmitting ? t("common.submittingButton") : t("common.submitButton")}
          </Button>
        </Card>
      </div>
    </form>
  );
};
