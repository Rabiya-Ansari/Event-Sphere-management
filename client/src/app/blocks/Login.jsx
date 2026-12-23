
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { Link } from "react-router-dom"

const Login = () => {

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    console.log(Object.fromEntries(formData.entries()))
  }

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
                    required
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
