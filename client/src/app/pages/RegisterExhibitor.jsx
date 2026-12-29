import { useState } from "react"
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
import { Input } from "@/components/ui/input";
import axios from "axios"

const RegisterExhibitor = () => {
  const [companyName, setCompanyName] = useState("")
  const [expoName, setExpoName] = useState("")
  const [companyLogo, setCompanyLogo] = useState(null)
  const [companyDocument, setCompanyDocument] = useState(null)
  
  const handleReset = () => {
    setCompanyName("")
    setExpoName("")
    setCompanyLogo(null)
    setCompanyDocument(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append("companyName", companyName)
      formData.append("expoName", expoName)
      formData.append("companyLogo", companyLogo)
      formData.append("companyDocument", companyDocument)
      formData.append("role", "exibitor")

      const response = await axios.post("/register", formData)

      console.log(response.data)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto py-10">
      <form onSubmit={handleSubmit} onReset={handleReset} className="space-y-6">
        <FieldGroup>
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
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSeparator />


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
                  value={expoName}
                  onChange={(e) => setExpoName(e.target.value)}
                  required
                />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSeparator />


          <FieldSeparator />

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
                  onChange={(e) => setCompanyLogo(e.target.files[0])}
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
                  onChange={(e) => setCompanyDocument(e.target.files[0])}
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
