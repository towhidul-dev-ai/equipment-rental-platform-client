import SignUpForm from "@/components/auth/SignUpForm";


const SignUpPage = () => {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-4 py-10">
      <div className="w-full max-w-6xl">
        <SignUpForm />
      </div>
    </main>
  );
};

export default SignUpPage;
