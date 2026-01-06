"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ControlledTextInput from "@/components/controlledInputs/ControlledTextInput";
import Link from "@/components/Link";
import useZodForm from "@/hooks/useZodForm";
import loginSchema from "@/schemas/loginSchema";
import { LoginFormData } from "@/schemas/loginSchema";

const Login = () => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useZodForm(loginSchema);

  const onSubmit = async (data: LoginFormData) => {
    alert("You logged in!");
    reset();
  };

  return (
    <main className='bg-tertiary flex flex-1 items-center justify-center py-4'>
      <form onSubmit={handleSubmit(onSubmit)} className='w-full'>
        <div className='flex items-center justify-center px-4 md:px-0'>
          <Card
            variant='card'
            className='bg-secondary flex w-full max-w-md flex-col items-center justify-center gap-4 rounded-2xl p-6 shadow-md backdrop-blur-sm'
          >
            <h2 className='text-title w-full text-white'>Login</h2>

            <div className='relative flex w-full items-center gap-4'>
              <ControlledTextInput
                name='email'
                defaultValue=''
                control={control}
                placeholder={"Email"}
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
                placeholder={"Password"}
                disabled={isSubmitting}
                className='placeholder:text-linkM placeholder:font-Barlow max-w-full min-w-0 flex-1 placeholder:text-base placeholder:font-medium'
              />
            </div>

            <Button variant='contained' color='primary' disabled={isSubmitting} type='submit'>
              {isSubmitting ? "Submitting..." : "Login "}
            </Button>
            <div className='font-sm mt-4 text-center text-white'>
              Don’t have an account?{" "}
              <Link href='/signup' className='text-primary font-sm underline'>
                Sign up
              </Link>
            </div>
          </Card>
        </div>
      </form>
    </main>
  );
};

export default Login;
