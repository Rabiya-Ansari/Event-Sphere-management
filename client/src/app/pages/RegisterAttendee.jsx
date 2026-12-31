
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
import api from "../../services/api"
import { useState } from "react"

const RegisterAttendee = () => {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [image, setImage] = useState(null);

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
           const formData=new FormData();

           formData.append("name",name);
           formData.append("email",email);
           formData.append("password",password);
           formData.append("image",image);

            const res = await api.post("/register", formData);
            console.log(res);
        }
        catch(err){
            console.error(err);
        }

    }

    return (
        <>
            <div className="w-full max-w-md mx-auto py-30">

                <form onSubmit={handleSubmit} encType="multipart/form-data">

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
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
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
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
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
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </Field>

                                {/* Profile */}
                                <Field>
                                    <FieldLabel htmlFor="confirmPassword">
                                        Profile Image
                                    </FieldLabel>

                                    <Input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type="file"
                                        placeholder="Confirm your password"
                                        required
                                        onChange={(e) => setImage(e.target.files[0])}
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
