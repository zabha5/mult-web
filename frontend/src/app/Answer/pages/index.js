import InputField from "../components/InputField";
import Button from "../components/Button";
import Link from "next/link";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <InputField label="Username or Email" />
        <InputField label="Password" type="password" />
        <Button className="w-full mb-4">Login</Button>
        <p className="text-center text-gray-600">
          Don’t have an account? <Link href="/register"><span className="text-blue-500">Register</span></Link>
        </p>
      </div>
    </div>
  )
}
