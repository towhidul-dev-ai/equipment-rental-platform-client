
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

    const handleGitHubSignUp = async () => {
     await authClient.signIn.social({
       provider: "github",
       callbackURL: "http://localhost:3000/",
       errorCallbackURL: "http://localhost:3000/login",
     });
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

         <Button
  type="button"
  variant="outline"
  onClick={handleGitHubSignUp}
  className="h-12 w-full"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="mr-2 h-5 w-5"
  >
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.06-.73.08-.72.08-.72 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.76.41-1.27.74-1.56-2.58-.29-5.3-1.29-5.3-5.73 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.16 1.19a10.98 10.98 0 0 1 5.76 0c2.18-1.5 3.15-1.19 3.15-1.19.63 1.6.24 2.78.12 3.07.75.81 1.2 1.84 1.2 3.11 0 4.45-2.72 5.43-5.31 5.72.42.36.79 1.06.79 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>

  Sign up with GitHub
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
