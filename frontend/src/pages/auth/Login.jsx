import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { loginUser } from "@/store/auth-Slice/index";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const initialState = {
  email: "",
  password: "",
};

// -------------------------------------

function AuthLogin() {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  // ------------------------------------

  function onSubmit(event) {
    event.preventDefault();

    dispatch(loginUser(formData)).then((data) => {

      if (data?.payload?.success) {
        toast.add({
          title: data?.payload?.message || "Login successful",
          type: "success",
        })
      } else {
        toast.add({
          title: data?.payload || "Something went wrong",
          type: "error",
        });
      }

    })
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h1>

        <p className="mt-2">
          Don't have an account?
          <Link
            className="ml-2 font-medium text-blue-600 hover:underline"
            to="/auth/signup"
          >
            Signup
          </Link>
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={onSubmit} className="space-y-4">
        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>

          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>

          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        {/* Submit */}
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>
    </div>
  );
}

export default AuthLogin;