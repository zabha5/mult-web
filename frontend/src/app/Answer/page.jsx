"use client";
import { useState } from "react";
// import Login from "./pages/login";
// import Register from "./pages/register";
import RegisterStep2 from "./pages/register-step2";
// import Dashboard from "./pages/dashboard";
import { useRouter } from "next/router";

export default function App(){
  const router = useRouter();
  const { page } = router.query;

  if (page === 'login') {
    return <Login />;
  } else if (page === 'register') {
    return <Register />;
  } else if (page === 'register-step2') {
    return <RegisterStep2 />;
  } else if (page === 'dashboard') {
    return <Dashboard />;
  } else {
    return <Login />;
  }
}