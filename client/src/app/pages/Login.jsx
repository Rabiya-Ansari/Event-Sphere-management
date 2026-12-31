import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import axios from "axios"
import { useState } from "react"

import { Link } from "react-router-dom"

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/login', { email, password });
      console.log(response.data);

    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">

      <div className="w-full max-w-md bg-background border rounded-xl shadow-sm p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            EventSphere
          </h1>

          <p className="text-muted-foreground mt-2">
            Welcome back! Login to your account.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <FieldGroup>

            <FieldSet>

              <FieldGroup>

                {/* Email */}
                <Field>
                  <FieldLabel htmlFor="email">
                    Email Address
                  </FieldLabel>

                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@gmail.com"
                    required value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>

                {/* Password */}
                <Field>
                  <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="password">
                      Password
                    </FieldLabel>

                    <Link
                      to="/forgot-password"
                      className="text-sm text-primary hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Field>

              </FieldGroup>

            </FieldSet>

            {/* Login Button */}
            <Button type="submit" className="w-full">
              Login
            </Button>

            {/* Register Link */}
            <FieldDescription className="text-center">
              Don't have an account?{" "}
              <Link
                to="/registerAttendee"
                className="text-primary font-medium hover:underline"
              >
                Register Now
              </Link>
            </FieldDescription>

          </FieldGroup>

        </form>

      </div>

    </div>
  )
}

export default Login
