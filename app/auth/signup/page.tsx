import SignupForm from "@/components/auth/signup-form"

export const metadata = {
  title: "Sign up | CloudBlog",
  description: "Create a new account",
}

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium leading-6 text-neutral-900">Create an account</h3>
        <p className="mt-1 text-sm text-neutral-500">
          Join our community and start writing
        </p>
      </div>
      <SignupForm />
    </div>
  )
}
