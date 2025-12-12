import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import { LogIn, Mail, Lock, AlertCircle, X } from "lucide-react";
import { ENDPOINTS } from "@/lib/endpoints";
import { apiService, AXIOS_METHODS } from "@/lib/axios-config";
import { type ParsedError } from "@/lib/error-handler";
import AuthLayout from "@/components/shared/AuthLayout.tsx";
import { useAuth } from "@/contexts/authContext";

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

type SignInFormData = z.infer<typeof signInSchema>;
const SignInForm = () => {

  const [apiError, setApiError] = useState<ParsedError | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });
  const navigate = useNavigate();
  const {login} = useAuth();

  const onSubmit = async (data: SignInFormData) => {
    setApiError(null);

    await apiService({
      method: AXIOS_METHODS.POST,
      endpoint: ENDPOINTS.AUTH.SIGN_IN,
      data,
      onSuccess: (data: { user: any }) => {
        console.log("set current user", data.user)
        login(data.user);
        navigate("/home");
      },
      onError: (error) => {
        setApiError(error);
      },
    });
  };

  return(   

      <Card className="w-full max-w-md shadow-lg border border-gray-200 bg-white">
        <CardHeader className="space-y-1 pb-4">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-md">
              <LogIn className="w-6 h-6 text-white" />
            </div>
          </div>
          <CardTitle className="text-center text-2xl font-semibold text-gray-900">
            Sign In to Your Account
          </CardTitle>
          <p className="text-center text-sm text-gray-500">
            Enter your credentials to continue.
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
              className="w-full h-11 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-medium shadow-md transition-all"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="pt-2 pb-6">
          <p className="text-center text-sm text-gray-600 w-full">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
 
  )}

export default function SignIn() {
  

  return (
    <AuthLayout 
    title="Welcome Back" 
    description="Enter your credentials to continue.">

      <SignInForm />
    </AuthLayout>


  );



}

