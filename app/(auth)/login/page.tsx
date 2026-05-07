//This is a server component by default
import LoginForm from "@/app/_components/LoginForm";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6">
        <LoginForm />
      </h1>
      <p className="mt-4 text-center text-gray-700">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          Register here
        </Link>
      </p>
    </div>
  );
};

export default LoginPage;
