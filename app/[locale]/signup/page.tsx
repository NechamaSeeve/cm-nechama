"use client";
import { useRouter } from "next/navigation";
import { SignupForm, SignupFormProps } from "@/collection/forms/SignupForm";

export default function Signup() {
  const router = useRouter();

  const onSubmit: SignupFormProps["onSubmit"] = async (values, setError) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: values.email,
          password: values.password,
          consent: values.consent
        })
      });
      if (res.ok) {
        router.replace("/login");
      } else {
        const errorData = await res.json();

        setError("email", {
          type: "manual",
          message: errorData.message
        });
      }
    } catch (error) {
      alert("An error occurred during signup.");
    }
  };
  return (
    <main className='flex flex-1 items-center justify-center py-4 md:py-0 xl:py-1'>
      <SignupForm onSubmit={onSubmit} />
    </main>
  );
}
