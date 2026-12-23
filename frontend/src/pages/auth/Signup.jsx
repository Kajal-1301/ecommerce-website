import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { registerUser } from "@/store/auth-Slice/index";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const initialState = { userName: "", email: "", password: "" }

// -------------------------------------

function AuthRegister() {
  const [formData, setFormData] = useState(initialState);

  const dispatch = useDispatch();
  const navigate = useNavigate();


  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  // ------------------------------------

  function onSubmit(event) {
    event.preventDefault();

    dispatch(registerUser(formData)).then((data) => {

      if (data?.payload?.success) {
        toast.add({
          title: data?.payload?.message || "Registration successful",
          type : "success"
        });

        navigate("/auth/login");

      } else {
        toast.add({
          title: data?.payload || "Something went wrong",
          type: "error",
        });
      }

    });
  }

  // -----------------------------

  return (
    <div className="mx-auto w-full max-w-md space-y-6">

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Create new account
        </h1>

        <p className="mt-2">
          Already have an account?
          <Link
            className="ml-2 font-medium text-blue-700 hover:underline"
            to="/auth/login"
          >
            Login
          </Link>
        </p>
      </div>

      {/* Signup Form */}
      <form onSubmit={onSubmit}>
        <div className="flex flex-col gap-4">

          {/* Username */}
          <div className="grid gap-1.5">
            <Label htmlFor="userName">  User Name </Label>

            <Input
              id="userName"
              name="userName"
              type="text"
              placeholder="Enter your user name"
              value={formData.userName}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="grid gap-1.5">
            <Label htmlFor="email"> Email </Label>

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
          <div className="grid gap-1.5">
            <Label htmlFor="password"> Password </Label>

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="mt-2 w-full"
          >
            Sign Up
          </Button>

        </div>
      </form>
    </div>
  );
}

export default AuthRegister;