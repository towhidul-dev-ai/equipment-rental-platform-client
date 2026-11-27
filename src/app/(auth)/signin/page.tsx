
import SignInForm from "@/components/auth/SignInForm";

const SignInPage = () => {
  return (
    <main className="flex w-full flex-1 items-center justify-center bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl">
        <SignInForm />
      </div>
    </main>
  );
};

export default SignInPage;
