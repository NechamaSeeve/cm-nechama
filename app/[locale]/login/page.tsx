"use client";
import { signIn } from "next-auth/react";
import { SignInForm, SignInFormProps } from "@/collection/forms/SignInForm";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const onSubmit: SignInFormProps["onSubmit"] = async (values, setError) => {
    try {
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false
      });

      if (res?.error) {
        setError("password", {
          type: "manual",
          message: "invalid credentials"
        });
        setError("email", {
          type: "manual",
          message: "invalid credentials"
        });
        return;
      }

      router.replace("/");
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <main className='flex flex-1 items-center justify-center py-4'>
      <SignInForm onSubmit={onSubmit} />
    </main>
  );
}
