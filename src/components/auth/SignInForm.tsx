
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { authClient, signIn } from "@/lib/auth-client";

const SignInForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  // ==========================================
  // EMAIL / PASSWORD SIGN IN
  // ==========================================

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (isLoading) return;

    const formData = new FormData(e.currentTarget);

    const email = String(
      formData.get("email") ?? ""
    ).trim();

    const password = String(
      formData.get("password") ?? ""
    );

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    try {
      // STEP 1: Sign in using Better Auth.
      const { data, error } = await signIn.email({
        email,
        password,
        rememberMe: true,
      });

      if (error) {
        console.error("[SIGN IN ERROR]", error);

        toast.error(
          error.message || "Invalid email or password."
        );

        return;
      }

      if (!data) {
        toast.error(
          "Sign-in failed. No response received."
        );

        return;
      }

      // STEP 2: Verify the authenticated session.
      let sessionFound = false;

      for (let attempt = 0; attempt < 5; attempt++) {
        const sessionResult =
          await authClient.getSession();

        console.log("[SESSION CHECK]", {
          attempt: attempt + 1,
          hasUser: Boolean(
            sessionResult.data?.user
          ),
          error: sessionResult.error?.message,
        });

        if (
          !sessionResult.error &&
          sessionResult.data?.user
        ) {
          sessionFound = true;
          break;
        }

        await new Promise((resolve) =>
          setTimeout(resolve, 500)
        );
      }

      if (!sessionFound) {
        console.error(
          "[SIGN IN] Authentication returned success, but no session was found."
        );

        toast.error(
          "Your session could not be verified. Please try again."
        );

        return;
      }

      // STEP 3: Authentication confirmed.
      toast.success("Sign in successful!");

      router.replace("/");
      router.refresh();

    } catch (error) {
      console.error("[SIGN IN FAILED]", error);

      toast.error(
        "Something went wrong. Please try again."
      );

    } finally {
      setIsLoading(false);
    }
  };

  // ==========================================
  // GITHUB SIGN IN
  // ==========================================

  const handleGoogleSignIn = async () => {
  try {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  } catch (error) {
    console.error("Google sign-in error:", error);
    toast.error("Unable to sign in with Google.");
  }
};

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="grid overflow-hidden rounded-3xl border bg-white shadow-2xl shadow-green-950/5 lg:grid-cols-2">

      {/* LEFT - RENTAL BRANDING */}

      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#14532D] p-10 text-white lg:flex xl:p-12">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-400/10" />

        <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-emerald-300/10" />

        <div className="relative z-10">

          <Link
            href="/"
            className="inline-flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#14532D]">
              <LockKeyhole size={22} />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              Rentora
            </span>
          </Link>

          <div className="mt-16 space-y-5">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-green-100">
              <Sparkles size={15} />
              Smarter equipment rentals
            </div>

            <h1 className="max-w-md text-4xl font-bold leading-tight xl:text-5xl">
              Rent what you need.

              <span className="mt-2 block text-green-300">
                Get more done.
              </span>
            </h1>

            <p className="max-w-md leading-7 text-green-100/80">
              Discover equipment, connect with trusted owners,
              and make your next project easier with Rentora.
            </p>

          </div>
        </div>

        {/* RENTAL PREVIEW */}

        <div className="relative z-10 mt-12 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-2xl">
              🛠️
            </div>

            <div>
              <p className="font-semibold">
                Equipment made accessible
              </p>

              <p className="mt-1 text-sm text-green-100/70">
                Find the right tools for every project.
              </p>
            </div>

          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">

            <div className="rounded-xl bg-white/10 p-3 text-center">
              <p className="text-xl font-bold">Easy</p>
              <p className="text-xs text-green-100/70">Booking</p>
            </div>

            <div className="rounded-xl bg-white/10 p-3 text-center">
              <p className="text-xl font-bold">Secure</p>
              <p className="text-xs text-green-100/70">Payments</p>
            </div>

            <div className="rounded-xl bg-white/10 p-3 text-center">
              <p className="text-xl font-bold">Local</p>
              <p className="text-xs text-green-100/70">Owners</p>
            </div>

          </div>
        </div>

        <div className="relative z-10 mt-8 flex items-center gap-2 text-sm text-green-100/70">
          <ShieldCheck size={17} />
          Your rental journey starts here.
        </div>

      </div>

      {/* RIGHT - SIGN IN FORM */}

      <div className="flex items-center justify-center p-6 sm:p-10 xl:p-12">

        <div className="w-full max-w-md">

          {/* MOBILE BRANDING */}

          <div className="mb-8 flex items-center gap-3 lg:hidden">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white">
              <LockKeyhole size={22} />
            </div>

            <Link
              href="/"
              className="text-2xl font-bold text-[#14532D]"
            >
              Rentora
            </Link>

          </div>

          {/* HEADING */}

          <div className="mb-8 space-y-3">

            <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
              Welcome back
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Sign in to your account
            </h2>

            <p className="text-sm leading-6 text-gray-500">
              Access your rentals, bookings, and account dashboard.
            </p>

          </div>

          <Card className="border-0 shadow-none">

            <CardContent className="p-0">

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* EMAIL */}

                <div className="space-y-2">

                  <Label
                    htmlFor="email"
                    className="text-gray-700"
                  >
                    Email address
                  </Label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      className="h-12 rounded-xl pl-10"
                      required
                      autoComplete="email"
                    />

                  </div>
                </div>

                {/* PASSWORD */}

                <div className="space-y-2">

                  <Label
                    htmlFor="password"
                    className="text-gray-700"
                  >
                    Password
                  </Label>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <Input
                      id="password"
                      name="password"
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Enter your password"
                      className="h-12 rounded-xl pl-10 pr-11"
                      required
                      autoComplete="current-password"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword((prev) => !prev)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>

                  </div>
                </div>

                {/* SIGN IN BUTTON */}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 w-full rounded-xl bg-[#14532D] text-white hover:bg-[#166534]"
                >
                  {isLoading ? (
                    "Signing in..."
                  ) : (
                    <>
                      Sign In
                      <ArrowRight
                        className="ml-2"
                        size={18}
                      />
                    </>
                  )}
                </Button>

              </form>

              {/* DIVIDER */}

              <div className="relative my-6">

                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>

                <div className="relative flex justify-center">
                  <span className="bg-white px-3 text-xs uppercase tracking-wider text-gray-400">
                    Or continue with
                  </span>
                </div>

              </div>

              {/* GITHUB */}

              {/* GOOGLE */}

<Button
  variant="outline"
  type="button"
  onClick={handleGoogleSignIn}
  className="h-12 w-full rounded-xl border-gray-200 hover:bg-gray-50"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 48 48"
    className="mr-2 h-5 w-5"
  >
    <path
      fill="#4285F4"
      d="M43.611 20.083H42V20H24v8h11.303C33.662 32.659 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
    />
    <path
      fill="#34A853"
      d="M24 44c5.268 0 10.006-1.956 13.58-5.14l-7.73-6C28.05 34.1 26.1 35 24 35c-5.2 0-9.62-3.32-11.2-7.95l-7.98 6.19C8.76 39.54 15.78 44 24 44z"
    />
    <path
      fill="#FBBC05"
      d="M12.8 27.05a12 12 0 0 1 0-6.1l-7.98-6.19a20 20 0 0 0 0 18.48l7.98-6.19z"
    />
    <path
      fill="#EA4335"
      d="M24 12c3.1 0 5.9 1.2 8.1 3.1l6.1-6.1C34.6 5.1 29.7 4 24 4 15.8 4 8.8 8.5 4.8 15l8 6C14.4 16 18.8 12 24 12z"
    />
  </svg>

  Continue with Google
</Button>

            </CardContent>

          </Card>

          {/* REGISTER */}

          <p className="mt-8 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}

            <Link
              href="/signup"
              className="font-semibold text-[#14532D] hover:text-green-700"
            >
              Create an account
            </Link>
          </p>

          {/* FOOTER */}

          <p className="mt-8 text-center text-xs leading-5 text-gray-400">
            By signing in, you agree to use Rentora responsibly
            and respect rental agreements.
          </p>

        </div>
      </div>
    </div>
  );
};

export default SignInForm;




// // "use client";

// // import { useState } from "react";
// // import Link from "next/link";
// // import {
// //   ArrowRight,
// //   Eye,
// //   EyeOff,
// //   LockKeyhole,
// //   Mail,
// //   ShieldCheck,
// //   Sparkles,
// // } from "lucide-react";
// // import { toast } from "sonner";

// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Label } from "@/components/ui/label";
// // import {
// //   Card,
// //   CardContent,
// // } from "@/components/ui/card";
// // import { signIn } from "@/lib/auth-client";
// // import { useRouter } from "next/navigation";

// // const SignInForm = () => {
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const router = useRouter()

// //   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();

// //     const formData = new FormData(e.currentTarget);

// //     const email = String(formData.get("email") ?? "").trim();
// //     const password = String(formData.get("password") ?? "");

// //     if (!email || !password) {
// //       toast.error("Please fill in all fields.");
// //       return;
// //     }

// //     setIsLoading(true);

// //     try {
// //       // TODO: Connect Better Auth sign-in here.
// //     const { data, error } = await signIn.email({
// //     email, // required, The email address of the user.
// //     password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
// //     rememberMe: true, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
// //     // callbackURL: "/"  // An optional URL to redirect to after the user signs in. (optional)
// //     });

// //     if (error) {
// //     toast.error(error.message || "Invalid email or password.");
// //     return;
// //   }

// //   if (!data) {
// //     toast.error("Sign-in failed. Please try again.");
// //     return;
// //   }

// //     // console.log(data, error)

// //       toast.info("Sign In Successfully.");
// //       router.push("/");
// //       router.refresh();
// //     } catch {
// //       toast.error("Something went wrong. Please try again.");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   const handleGoogleSignIn = () => {
// //     // TODO: Connect Better Auth Google sign-in here.
// //     toast.info("Google authentication will be added soon.");
// //   };

// //   return (
// //     <div className="grid overflow-hidden rounded-3xl border bg-white shadow-2xl shadow-green-950/5 lg:grid-cols-2">

// //       {/* Left - Rental Branding */}
// //       <div className="relative hidden flex-col justify-between overflow-hidden bg-[#14532D] p-10 text-white lg:flex xl:p-12">

// //         {/* Background decoration */}
// //         <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-400/10" />
// //         <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-emerald-300/10" />

// //         <div className="relative z-10">
// //           <Link href="/" className="inline-flex items-center gap-3">
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#14532D]">
// //               <LockKeyhole size={22} />
// //             </div>

// //             <span className="text-2xl font-bold tracking-tight">
// //               Rentora
// //             </span>
// //           </Link>

// //           <div className="mt-16 space-y-5">
// //             <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-green-100">
// //               <Sparkles size={15} />
// //               Smarter equipment rentals
// //             </div>

// //             <h1 className="max-w-md text-4xl font-bold leading-tight xl:text-5xl">
// //               Rent what you need.
// //               <span className="mt-2 block text-green-300">
// //                 Get more done.
// //               </span>
// //             </h1>

// //             <p className="max-w-md leading-7 text-green-100/80">
// //               Discover equipment, connect with trusted owners,
// //               and make your next project easier with Rentora.
// //             </p>
// //           </div>
// //         </div>

// //         {/* Rental preview */}
// //         <div className="relative z-10 mt-12 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
// //           <div className="flex items-center gap-4">
// //             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-2xl">
// //               🛠️
// //             </div>

// //             <div>
// //               <p className="font-semibold">Equipment made accessible</p>
// //               <p className="mt-1 text-sm text-green-100/70">
// //                 Find the right tools for every project.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="mt-5 grid grid-cols-3 gap-3">
// //             <div className="rounded-xl bg-white/10 p-3 text-center">
// //               <p className="text-xl font-bold">Easy</p>
// //               <p className="text-xs text-green-100/70">Booking</p>
// //             </div>

// //             <div className="rounded-xl bg-white/10 p-3 text-center">
// //               <p className="text-xl font-bold">Secure</p>
// //               <p className="text-xs text-green-100/70">Payments</p>
// //             </div>

// //             <div className="rounded-xl bg-white/10 p-3 text-center">
// //               <p className="text-xl font-bold">Local</p>
// //               <p className="text-xs text-green-100/70">Owners</p>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="relative z-10 mt-8 flex items-center gap-2 text-sm text-green-100/70">
// //           <ShieldCheck size={17} />
// //           Your rental journey starts here.
// //         </div>
// //       </div>

// //       {/* Right - Sign In Form */}
// //       <div className="flex items-center justify-center p-6 sm:p-10 xl:p-12">
// //         <div className="w-full max-w-md">

// //           {/* Mobile branding */}
// //           <div className="mb-8 flex items-center gap-3 lg:hidden">
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white">
// //               <LockKeyhole size={22} />
// //             </div>

// //             <Link href="/" className="text-2xl font-bold text-[#14532D]">
// //               Rentora
// //             </Link>
// //           </div>

// //           <div className="mb-8 space-y-3">
// //             <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
// //               Welcome back
// //             </p>

// //             <h2 className="text-3xl font-bold tracking-tight text-gray-900">
// //               Sign in to your account
// //             </h2>

// //             <p className="text-sm leading-6 text-gray-500">
// //               Access your rentals, bookings, and account dashboard.
// //             </p>
// //           </div>

// //           <Card className="border-0 shadow-none">
// //             <CardContent className="p-0">
// //               <form onSubmit={handleSubmit} className="space-y-5">

// //                 {/* Email */}
// //                 <div className="space-y-2">
// //                   <Label htmlFor="email" className="text-gray-700">
// //                     Email address
// //                   </Label>

// //                   <div className="relative">
// //                     <Mail
// //                       size={18}
// //                       className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
// //                     />

// //                     <Input
// //                       id="email"
// //                       name="email"
// //                       type="email"
// //                       placeholder="you@example.com"
// //                       className="h-12 rounded-xl pl-10"
// //                       required
// //                       autoComplete="email"
// //                     />
// //                   </div>
// //                 </div>

// //                 {/* Password */}
// //                 <div className="space-y-2">
// //                   <Label htmlFor="password" className="text-gray-700">
// //                     Password
// //                   </Label>

// //                   <div className="relative">
// //                     <LockKeyhole
// //                       size={18}
// //                       className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
// //                     />

// //                     <Input
// //                       id="password"
// //                       name="password"
// //                       type={showPassword ? "text" : "password"}
// //                       placeholder="Enter your password"
// //                       className="h-12 rounded-xl pl-10 pr-11"
// //                       required
// //                       autoComplete="current-password"
// //                     />

// //                     <button
// //                       type="button"
// //                       onClick={() => setShowPassword((prev) => !prev)}
// //                       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
// //                       aria-label={
// //                         showPassword ? "Hide password" : "Show password"
// //                       }
// //                     >
// //                       {showPassword ? (
// //                         <EyeOff size={18} />
// //                       ) : (
// //                         <Eye size={18} />
// //                       )}
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Sign In */}
// //                 <Button
// //                   type="submit"
// //                   disabled={isLoading}
// //                   className="h-12 w-full rounded-xl bg-[#14532D] text-white hover:bg-[#166534]"
// //                 >
// //                   {isLoading ? (
// //                     "Signing in..."
// //                   ) : (
// //                     <>
// //                       Sign In
// //                       <ArrowRight className="ml-2" size={18} />
// //                     </>
// //                   )}
// //                 </Button>
// //               </form>

// //               {/* Divider */}
// //               <div className="relative my-6">
// //                 <div className="absolute inset-0 flex items-center">
// //                   <span className="w-full border-t border-gray-200" />
// //                 </div>

// //                 <div className="relative flex justify-center">
// //                   <span className="bg-white px-3 text-xs uppercase tracking-wider text-gray-400">
// //                     Or continue with
// //                   </span>
// //                 </div>
// //               </div>

// //               {/* Google */}
// //               <Button
// //                 variant="outline"
// //                 type="button"
// //                 onClick={handleGoogleSignIn}
// //                 className="h-12 w-full rounded-xl border-gray-200 hover:bg-gray-50"
// //               >
// //                 <svg
// //                   xmlns="http://www.w3.org/2000/svg"
// //                   viewBox="0 0 48 48"
// //                   className="mr-2 h-5 w-5"
// //                 >
// //                   <path
// //                     fill="#EA4335"
// //                     d="M24 9.5c3.54 0 6.71 1.22 9.21 3.61l6.85-6.85C35.91 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.44 13.7 17.76 9.5 24 9.5Z"
// //                   />
// //                   <path
// //                     fill="#4285F4"
// //                     d="M46.98 24.55c0-1.57-.15-3.09-.44-4.55H24v9.02h12.89c-.58 3.01-2.27 5.56-4.78 7.27l7.73 6C44.35 37.89 46.98 31.73 46.98 24.55Z"
// //                   />
// //                   <path
// //                     fill="#FBBC05"
// //                     d="M10.54 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"
// //                   />
// //                   <path
// //                     fill="#34A853"
// //                     d="M24 48c6.47 0 11.91-2.13 15.84-5.71l-7.73-6c-2.14 1.45-4.88 2.3-8.11 2.3-6.24 0-11.56-4.2-13.46-9.89l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
// //                   />
// //                 </svg>

// //                 Continue with Google
// //               </Button>
// //             </CardContent>
// //           </Card>

// //           {/* Register */}
// //           <p className="mt-8 text-center text-sm text-gray-500">
// //             Don&apos;t have an account?{" "}
// //             <Link
// //               href="/signup"
// //               className="font-semibold text-[#14532D] hover:text-green-700"
// //             >
// //               Create an account
// //             </Link>
// //           </p>

// //           {/* Footer */}
// //           <p className="mt-8 text-center text-xs leading-5 text-gray-400">
// //             By signing in, you agree to use Rentora responsibly
// //             and respect rental agreements.
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignInForm;



// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowRight,
//   Eye,
//   EyeOff,
//   LockKeyhole,
//   Mail,
//   ShieldCheck,
//   Sparkles,
// } from "lucide-react";
// import { toast } from "sonner";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   Card,
//   CardContent,
// } from "@/components/ui/card";

// import { authClient, signIn } from "@/lib/auth-client";

// const SignInForm = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   const router = useRouter();

//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>
//   ) => {
//     e.preventDefault();

//     if (isLoading) return;

//     const formData = new FormData(e.currentTarget);

//     const email = String(
//       formData.get("email") ?? ""
//     ).trim();

//     const password = String(
//       formData.get("password") ?? ""
//     );

//     if (!email || !password) {
//       toast.error("Please fill in all fields.");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       // Step 1: Sign in using Better Auth.
//       const { data, error } = await signIn.email({
//         email,
//         password,
//         rememberMe: true,
//       });

//       if (error) {
//         console.error("Better Auth sign-in error:", error);
//         toast.error(
//           error.message || "Invalid email or password."
//         );
//         return;
//       }

//       if (!data) {
//         toast.error("Sign-in failed. Please try again.");
//         return;
//       }

//       // Step 2: Verify that the session is available.
//       // let sessionFound = false;

//       // for (let attempt = 0; attempt < 5; attempt++) {
//       //   const sessionResult = await authClient.getSession();

//       //   if (
//       //     !sessionResult.error &&
//       //     sessionResult.data?.user
//       //   ) {
//       //     sessionFound = true;
//       //     break;
//       //   }

//       //   await new Promise((resolve) =>
//       //     setTimeout(resolve, 300)
//       //   );
//       // }

//       // if (!sessionFound) {
//       //   console.error(
//       //     "Better Auth sign-in succeeded, but session was not available."
//       //   );

//       //   toast.error(
//       //     "Your session could not be verified. Please try again."
//       //   );
//       //   return;
//       // }

//       // Step 3: Navigate only after session confirmation.
//       toast.success("Sign in successful!");

//       router.replace("/");
//       router.refresh();

//     } catch (error) {
//       console.error("Sign-in failed:", error);

//       toast.error(
//         "Something went wrong. Please try again."
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

// //   const handleGitHubSignIn = async () => {
// //   await authClient.signIn.social({
// //     provider: "github",
// //     callbackURL: "/",
// //   });
// // };

//    const handleGitHubSignIn = async () => {
//   await authClient.signIn.social({
//     provider: "github",
//     callbackURL: "http://localhost:3000/",
//     errorCallbackURL: "http://localhost:3000/login",
//   });
// };


//   // const handleGoogleSignIn = () => {
//   //   toast.info("Google authentication will be added soon.");
//   // };

//   return (
//     <div className="grid overflow-hidden rounded-3xl border bg-white shadow-2xl shadow-green-950/5 lg:grid-cols-2">

//       {/* Left - Rental Branding */}
//       <div className="relative hidden flex-col justify-between overflow-hidden bg-[#14532D] p-10 text-white lg:flex xl:p-12">

//         <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-400/10" />
//         <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-emerald-300/10" />

//         <div className="relative z-10">
//           <Link href="/" className="inline-flex items-center gap-3">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#14532D]">
//               <LockKeyhole size={22} />
//             </div>

//             <span className="text-2xl font-bold tracking-tight">
//               Rentora
//             </span>
//           </Link>

//           <div className="mt-16 space-y-5">
//             <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm text-green-100">
//               <Sparkles size={15} />
//               Smarter equipment rentals
//             </div>

//             <h1 className="max-w-md text-4xl font-bold leading-tight xl:text-5xl">
//               Rent what you need.
//               <span className="mt-2 block text-green-300">
//                 Get more done.
//               </span>
//             </h1>

//             <p className="max-w-md leading-7 text-green-100/80">
//               Discover equipment, connect with trusted owners,
//               and make your next project easier with Rentora.
//             </p>
//           </div>
//         </div>

//         <div className="relative z-10 mt-12 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
//           <div className="flex items-center gap-4">
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400 text-2xl">
//               🛠️
//             </div>

//             <div>
//               <p className="font-semibold">
//                 Equipment made accessible
//               </p>
//               <p className="mt-1 text-sm text-green-100/70">
//                 Find the right tools for every project.
//               </p>
//             </div>
//           </div>

//           <div className="mt-5 grid grid-cols-3 gap-3">
//             <div className="rounded-xl bg-white/10 p-3 text-center">
//               <p className="text-xl font-bold">Easy</p>
//               <p className="text-xs text-green-100/70">Booking</p>
//             </div>

//             <div className="rounded-xl bg-white/10 p-3 text-center">
//               <p className="text-xl font-bold">Secure</p>
//               <p className="text-xs text-green-100/70">Payments</p>
//             </div>

//             <div className="rounded-xl bg-white/10 p-3 text-center">
//               <p className="text-xl font-bold">Local</p>
//               <p className="text-xs text-green-100/70">Owners</p>
//             </div>
//           </div>
//         </div>

//         <div className="relative z-10 mt-8 flex items-center gap-2 text-sm text-green-100/70">
//           <ShieldCheck size={17} />
//           Your rental journey starts here.
//         </div>
//       </div>

//       {/* Right - Sign In Form */}
//       <div className="flex items-center justify-center p-6 sm:p-10 xl:p-12">
//         <div className="w-full max-w-md">

//           {/* Mobile branding */}
//           <div className="mb-8 flex items-center gap-3 lg:hidden">
//             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14532D] text-white">
//               <LockKeyhole size={22} />
//             </div>

//             <Link href="/" className="text-2xl font-bold text-[#14532D]">
//               Rentora
//             </Link>
//           </div>

//           <div className="mb-8 space-y-3">
//             <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
//               Welcome back
//             </p>

//             <h2 className="text-3xl font-bold tracking-tight text-gray-900">
//               Sign in to your account
//             </h2>

//             <p className="text-sm leading-6 text-gray-500">
//               Access your rentals, bookings, and account dashboard.
//             </p>
//           </div>

//           <Card className="border-0 shadow-none">
//             <CardContent className="p-0">
//               <form onSubmit={handleSubmit} className="space-y-5">

//                 {/* Email */}
//                 <div className="space-y-2">
//                   <Label htmlFor="email" className="text-gray-700">
//                     Email address
//                   </Label>

//                   <div className="relative">
//                     <Mail
//                       size={18}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                     />

//                     <Input
//                       id="email"
//                       name="email"
//                       type="email"
//                       placeholder="you@example.com"
//                       className="h-12 rounded-xl pl-10"
//                       required
//                       autoComplete="email"
//                     />
//                   </div>
//                 </div>

//                 {/* Password */}
//                 <div className="space-y-2">
//                   <Label htmlFor="password" className="text-gray-700">
//                     Password
//                   </Label>

//                   <div className="relative">
//                     <LockKeyhole
//                       size={18}
//                       className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//                     />

//                     <Input
//                       id="password"
//                       name="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="Enter your password"
//                       className="h-12 rounded-xl pl-10 pr-11"
//                       required
//                       autoComplete="current-password"
//                     />

//                     <button
//                       type="button"
//                       onClick={() =>
//                         setShowPassword((prev) => !prev)
//                       }
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
//                       aria-label={
//                         showPassword ? "Hide password" : "Show password"
//                       }
//                     >
//                       {showPassword ? (
//                         <EyeOff size={18} />
//                       ) : (
//                         <Eye size={18} />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 {/* Sign In */}
//                 <Button
//                   type="submit"
//                   disabled={isLoading}
//                   className="h-12 w-full rounded-xl bg-[#14532D] text-white hover:bg-[#166534]"
//                 >
//                   {isLoading ? (
//                     "Signing in..."
//                   ) : (
//                     <>
//                       Sign In
//                       <ArrowRight className="ml-2" size={18} />
//                     </>
//                   )}
//                 </Button>
//               </form>

//               {/* Divider */}
//               <div className="relative my-6">
//                 <div className="absolute inset-0 flex items-center">
//                   <span className="w-full border-t border-gray-200" />
//                 </div>

//                 <div className="relative flex justify-center">
//                   <span className="bg-white px-3 text-xs uppercase tracking-wider text-gray-400">
//                     Or continue with
//                   </span>
//                 </div>
//               </div>

//               {/* Google */}
//              <Button
//   variant="outline"
//   type="button"
//   onClick={handleGitHubSignIn}
//   className="h-12 w-full rounded-xl border-gray-200 hover:bg-gray-50"
// >
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox="0 0 24 24"
//     fill="currentColor"
//     className="mr-2 h-5 w-5"
//   >
//     <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.58-.29-5.3-1.29-5.3-5.73 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.16 1.19a10.98 10.98 0 0 1 5.76 0c2.18-1.5 3.15-1.19 3.15-1.19.63 1.6.24 2.78.12 3.07.75.81 1.2 1.84 1.2 3.11 0 4.45-2.72 5.43-5.31 5.72.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
//   </svg>

//   Continue with GitHub
// </Button>
//             </CardContent>
//           </Card>

//           {/* Register */}
//           <p className="mt-8 text-center text-sm text-gray-500">
//             Don&apos;t have an account?{" "}
//             <Link
//               href="/signup"
//               className="font-semibold text-[#14532D] hover:text-green-700"
//             >
//               Create an account
//             </Link>
//           </p>

//           <p className="mt-8 text-center text-xs leading-5 text-gray-400">
//             By signing in, you agree to use Rentora responsibly
//             and respect rental agreements.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignInForm;



