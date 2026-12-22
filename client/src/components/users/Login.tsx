import { useQueryClient } from "@tanstack/react-query";
import { useState, type SubmitEvent } from "react";
import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);

    const body = new URLSearchParams({
      username: String(formData.get("username") ?? ""),
      password: String(formData.get("password") ?? "")
    });

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        credentials: "include",
        body
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ["user"]
      });

      navigate(data.redirectUrl || "/homehub");
    } catch (err) {
      console.error("Login error:", err);
      setError("Unable to contact the server");
    }
  };

  const inputStyles = "w-full min-w-0 rounded-l-md border border-[#41533b]/30 dark:border-[#1D281E]/30 bg-white px-4 py-3 text-[#41533b] dark:text-[#1D281E] outline-none transition focus:border-[#41533b] focus:ring-2 focus:ring-[#41533b]/30";
  const labelStyles = "mb-2 block font-semibold tracking-wide text-[#41533b] dark:text-neutral-300";
  const hintStyles = "flex shrink-0 items-center rounded-r-md border border-l-0 border-[#41533b]/30 bg-[#41533b]/10 dark:bg-[#1D281E]/10 px-3 text-sm text-[#41533b]/70 dark:text-neutral-300 dark:border-neutral-300/70";

  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
        min-h-screen bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full mx-auto no-select space-y-25 z-0'
      >
        <div className="pointer-events-none h-[101%] absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Login" className="z-10 flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-5 backdrop-blur-lg border border-white dark:border-neutral-300
          w-full max-w-6xl mx-auto mb-10 px-8 pt-8 pb-4"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center no-select">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span className="no-select">Login</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium">
            After you...
          </h2>
        </article>

        {error && (
          <>
            <p className="text-center font-semibold text-red-700">
              {error}
            </p>
          </>
        )}

        <article className="z-10 w-full mx-auto max-w-6xl dark:bg-[#1D281E]/20">
          <form action="/login" method="POST" noValidate onSubmit={handleLogin}
            className="w-full space-y-6 p-5 sm:p-7 backdrop-blur-md border border-white/50 dark:border-neutral-300
              rounded-md dark:bg-[#41533b]/90 inset-shadow-[0_0_30px_rgba(65,83,59,0.3)] shadow-lg shadow-[#41533b]
              dark:inset-shadow-[0_0_26px_rgba(205,215,190,0.65)]"
          >
            {/* Username */}
            <div>
              <label htmlFor="username" className={labelStyles}>Username</label>
              <div className="flex">
                <input type="text" className={inputStyles} id="username" name="username" autoFocus required placeholder="Enter username" />
                <span className={hintStyles}>Please enter here</span>
              </div>
              <p className="mt-2 text-sm text-[#41533b]/65">Looking good, nice choice!</p>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className={labelStyles}>Password</label>
              <div className="flex">
                <input type="password" className={inputStyles} id="password" name="password" required placeholder="Enter password" />
                <span className={hintStyles}>Don't let anyone see...</span>
              </div>
              <p className="mt-2 text-sm text-[#41533b]/65">No idea what your password is, make it a good one.</p>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button type="submit" className="group w-full text-lg items-center justify-between rounded-md border
              border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-5 py-3 font-bold 
                tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                Log In
              </button>
            </div>
          </form>
        </article>
      </section>
    </>
  );
};

export default Login;