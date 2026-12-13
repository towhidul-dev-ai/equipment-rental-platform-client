
"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  Camera,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient, signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const SignUpForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const image = String(formData.get("image") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const role = String(formData.get("role") ?? "customer");

    if (!name || !email || !password) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    if (!/[A-Z]/.test(password)) {
      toast.error("Password must contain at least one uppercase letter.");
      return;
    }

    if (!/[a-z]/.test(password)) {
      toast.error("Password must contain at least one lowercase letter.");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Connect Better Auth signup here.
    const { data, error } = await signUp.email({
    name: name, // required, The name of the user.
    email: email, // required, The email address of the user.
    password: password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
    image: image || undefined, // An optional profile image of the user.
    callbackURL: "/",

    });
    
    console.log({data, error})

      console.log({
        name,
        email,
        image,
        password,
        role,
      });

      toast.info("Account created successfully! Please check your email to verify your account.");
      router.push("/")
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

//   const handleGitHubSignUp = async () => {
//   await authClient.signIn.social({
//     provider: "github",
//     callbackURL: "/",
//   });
// };

    const handleGoogleSignUp = async () => {
  try {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
      errorCallbackURL: "/signup",
    });
  } catch (error) {
    console.error("Google sign-up error:", error);
    toast.error("Unable to sign up with Google.");
  }
};

  return (
    <div className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl lg:grid-cols-2">
      {/* Left Branding Panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-[#14532D] p-10 text-white lg:flex xl:p-14">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-400/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#14532D]">
              <Camera size={24} />
            </div>

            <span className="text-2xl font-bold tracking-tight">
              Rentora
            </span>
          </Link>

          <div className="mt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-green-100">
              <Sparkles size={16} />
              Join the rental community
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight xl:text-5xl">
              Start your
              <span className="mt-2 block text-green-300">
                rental journey
              </span>
              today.
            </h1>

            <p className="mt-6 max-w-md leading-7 text-green-100/80">
              Create your account to discover equipment, manage
              rentals, and connect with trusted equipment owners.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-16 space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
              <ShieldCheck size={22} />
            </div>

            <div>
              <p className="font-semibold">Trusted rental platform</p>
              <p className="text-sm text-green-100/70">
                A convenient way to rent and manage equipment.
              </p>
            </div>
          </div>

          <div className="border-t border-white/15 pt-5">
            <p className="text-sm text-green-100/70">
              Rent smarter. Save more. Get things done.
            </p>
          </div>
        </div>
      </div>

      {/* Right Signup Form */}
      <div className="p-6 sm:p-10 xl:p-14">
        <div className="mx-auto max-w-md">
          {/* Mobile Branding */}
          <Link
            href="/"
            className="mb-8 flex items-center gap-3 lg:hidden"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14532D] text-white">
              <Camera size={20} />
            </div>

            <span className="text-xl font-bold text-gray-900">
              Rentora
            </span>
          </Link>

          <div className="mb-8">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#16A34A]">
              Create account
            </span>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
              Join Rentora
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Create your account and get started with equipment rentals.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Full name *</Label>

              <div className="relative">
                <UserRound
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email address *</Label>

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
                  className="h-12 pl-10"
                  required
                />
              </div>
            </div>

            {/* Image URL */}
            <div className="space-y-2">
              <Label htmlFor="image">Profile photo URL</Label>

              <div className="relative">
                <Camera
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  className="h-12 pl-10"
                />
              </div>

              <p className="text-xs text-gray-400">
                Optional. You can add your profile photo later.
              </p>
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role">Account type *</Label>

              <select
                id="role"
                name="role"
                defaultValue="customer"
                className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-[#16A34A]"
              >
                <option value="customer">Customer — Rent equipment</option>
                <option value="owner">Owner — List equipment</option>
              </select>

              <p className="text-xs text-gray-400">
                Admin accounts are managed separately.
              </p>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  className="h-12 pl-10 pr-12"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-gray-700"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <p className="text-xs text-gray-400">
                At least 6 characters, including uppercase and lowercase letters.
              </p>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isLoading}
              className="h-12 w-full bg-[#14532D] text-white hover:bg-[#166534]"
            >
              {isLoading ? (
                "Creating account..."
              ) : (
                <>
                  Create account
                  <ArrowRight className="ml-2" size={18} />
                </>
              )}
            </Button>
          </form>

          {/* Google */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-400">
              OR CONTINUE WITH
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

     
{/* GOOGLE */}

<Button
  variant="outline"
  type="button"
  onClick={handleGoogleSignUp}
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


          {/* Login Link */}
          <p className="mt-8 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="font-semibold text-[#14532D] hover:text-[#16A34A]"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-5 text-center text-xs leading-5 text-gray-400">
            By creating an account, you agree to use Rentora responsibly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
