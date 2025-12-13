import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/ui/formInput";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { UserPlus, Mail, Lock, User, AlertCircle, X } from "lucide-react";
import { apiService } from "@/lib/axios-config";
import { ENDPOINTS } from "@/lib/endpoints";
import { type ParsedError } from "@/lib/error-handler";
import AuthLayout from "@/components/shared/AuthLayout.tsx";
import { useAuth, type CurrentUser } from "@/contexts/authContext";

const STRONG_PASSWORD_REGEX =
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;

const signUpSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .regex(STRONG_PASSWORD_REGEX, {
      message:
        "Password must be at least 8 characters with a letter, number, and special character",
    }),
});

type SignUpFormData = z.infer<typeof signUpSchema>;
const SignUpForm = () => {
  const { login } = useAuth()

  const [apiError, setApiError] = useState<ParsedError | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  const navigate = useNavigate();

  const onSubmit = async (data: SignUpFormData) => {
    setApiError(null);

    await apiService({
      method: "post",
      endpoint: ENDPOINTS.AUTH.SIGN_UP,
      data,
      onSuccess: (responseData: CurrentUser) => {
        console.log("set current user", responseData)
        login(responseData);
        navigate("/home");
      },
      onError: (error) => {
        setApiError(error);
      },
    });
  };
  return (
        <Card className="w-full max-w-md shadow-lg border border-gray-200 bg-white">
          <CardHeader className="space-y-1 pb-4">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-md">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
            </div>
            <CardTitle className="text-center text-2xl font-semibold text-gray-900">
              Create Your Account
            </CardTitle>
            <p className="text-center text-sm text-gray-500">
              Join us and get started instantly.
            </p>
          </CardHeader>

          <CardContent className="pt-2">
            {apiError && (
              <Alert variant="destructive" className="mb-4 relative">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="pr-8">
                  {apiError.message}
                  {apiError.type === "network" && (
                    <div className="mt-1 text-xs">
                      Connection failed. Please check your internet and try again.
                    </div>
                  )}
                </AlertDescription>
                <button
                  onClick={() => setApiError(null)}
                  className="absolute right-2 top-2 rounded-sm opacity-70 hover:opacity-100 transition-opacity"
                  type="button"
                  aria-label="Close alert"
                >
                  <X className="h-4 w-4" />
                </button>
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <FormInput
                label="Full Name"
                required
                Icon={User}
                type="text"
                placeholder="John Doe"
                error={errors.name?.message}
                {...register("name")}
              />

              <FormInput
                label="Email"
                required
                Icon={Mail}
                type="email"
                placeholder="johndoe@example.com"
                error={errors.email?.message}
                {...register("email")}
              />

              <FormInput
                label="Password"
                required
                Icon={Lock}
                type="password"
                placeholder="••••••••"
                error={errors.password?.message}
                {...register("password")}
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-lg bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-sm font-medium shadow-md transition-all"
              >
                {isSubmitting ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="pt-2 pb-6">
            <p className="text-center text-sm text-gray-600 w-full">
              Already have an account?{" "}
              <Link
                to="/signin"
                className="font-semibold text-purple-600 hover:text-purple-700 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
  );
};

export default function SignUp() {
  return (
      <AuthLayout 
      title="Welcome" 
      description="Create an account and start exploring the platform built with reliability, elegance, and performance in mind.">
        <SignUpForm />
      </AuthLayout>

     
  );
}

