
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
import { Textarea } from "@/components/ui/textarea"

const RegisterExhibitor = () => {

  const handleSubmit = (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    console.log(Object.fromEntries(formData.entries()))
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6">

      <form onSubmit={handleSubmit} className="space-y-6">

        <FieldGroup>

          {/* Company Registration */}
          <FieldSet>
            <FieldLegend className="text-xl font-bold">
              Company Registration
            </FieldLegend>

            <FieldDescription>
              Register your company as an exhibitor at EventSphere.
            </FieldDescription>

            <FieldGroup>

              <Field>
                <FieldLabel htmlFor="companyName">
                  Company Name
                </FieldLabel>

                <Input
                  id="companyName"
                  name="companyName"
                  placeholder="Enter your company name"
                  required
                />
              </Field>

            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          {/* Expo Application */}
          <FieldSet>
            <FieldLegend className="text-xl font-bold">
              Expo Application
            </FieldLegend>

            <FieldDescription>
              Enter the expo you want to participate in.
            </FieldDescription>

            <FieldGroup>

              <Field>
                <FieldLabel htmlFor="expoName">
                  Expo Name
                </FieldLabel>

                <Input
                  id="expoName"
                  name="expoName"
                  placeholder="Enter expo name"
                  required
                />
              </Field>

            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          {/* Products and Services */}
          <FieldSet>
            <FieldLegend className="text-xl font-bold">
              Products & Services
            </FieldLegend>

            <FieldDescription>
              List the products or services your company will showcase.
            </FieldDescription>

            <FieldGroup>

              <Field>
                <FieldLabel htmlFor="products">
                  Products / Services
                </FieldLabel>

                <Textarea
                  id="products"
                  name="products"
                  placeholder="Describe your products or services..."
                  className="resize-none"
                  required
                />
              </Field>

            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          {/* Company Documents */}
          <FieldSet>
            <FieldLegend className="text-xl font-bold">
              Company Documents
            </FieldLegend>

            <FieldDescription>
              Upload your company logo and supporting documents.
            </FieldDescription>

            <FieldGroup>

              <Field>
                <FieldLabel htmlFor="companyLogo">
                  Company Logo
                </FieldLabel>

                <Input
                  id="companyLogo"
                  name="companyLogo"
                  type="file"
                  accept="image/*"
                  required
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="companyDocument">
                  Company Documents
                </FieldLabel>

                <Input
                  id="companyDocument"
                  name="companyDocument"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                />
              </Field>

            </FieldGroup>
          </FieldSet>

          {/* Submit */}
          <Field orientation="horizontal" className="justify-end">

            <Button type="reset" variant="outline">
              Cancel
            </Button>

            <Button type="submit">
              Register as Exhibitor
            </Button>

          </Field>

        </FieldGroup>

      </form>
    </div>
  )
}

export default RegisterExhibitor
