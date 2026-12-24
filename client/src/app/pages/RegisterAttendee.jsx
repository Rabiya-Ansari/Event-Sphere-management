
import { Button } from "@/components/ui/button"
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSeparator,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const RegisterAttendee = () => {

    const handleSubmit = (e) => {
        e.preventDefault()

    }

    return (
        <>
            <div className="w-full max-w-md mx-auto py-30">

                <form onSubmit={handleSubmit}>

                    <FieldGroup>

                        <FieldSet>

                            <FieldLegend className="text-xl font-bold">
                                Register as Attendee
                            </FieldLegend>

                            <FieldDescription>
                                Create your account to explore and register for upcoming expos.
                            </FieldDescription>

                            <FieldGroup>

                                {/* Full Name */}
                                <Field>
                                    <FieldLabel htmlFor="name">
                                        Full Name
                                    </FieldLabel>

                                    <Input
                                        id="name"
                                        name="name"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </Field>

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
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>

                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        placeholder="Create your password"
                                        required
                                    />
                                </Field>

                                {/* Confirm Password */}
                                <Field>
                                    <FieldLabel htmlFor="confirmPassword">
                                        Confirm Password
                                    </FieldLabel>

                                    <Input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        required
                                    />
                                </Field>

                            </FieldGroup>

                        </FieldSet>

                        <FieldSeparator />

                        <Field orientation="horizontal" className="justify-end">

                            <Button type="reset" variant="outline">
                                Cancel
                            </Button>

                            <Button type="submit">
                                Register
                            </Button>

                        </Field>

                    </FieldGroup>

                </form>

            </div>
        </>
    )
}

export default RegisterAttendee
