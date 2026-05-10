import LoginForm from "@/components/auth/login-form"

export const metadata = {
  title: "Login | CloudBlog",
  description: "Sign in to your account",
}

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium leading-6 text-neutral-900">Welcome back</h3>
        <p className="mt-1 text-sm text-neutral-500">
          Sign in to your account to continue
        </p>
      </div>
      <LoginForm />
    </div>
  )
}
