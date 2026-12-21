import { FaTree } from "react-icons/fa6";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { InboxIcon, MailOpenIcon, MailsIcon } from "@animateicons/react/lucide";
import type { SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";

const inputStyles = "w-full rounded-md border border-[#41533b]/20 bg-white/90 px-4 py-3 text-[#41533b] dark:text-[#1D281E] outline-none transition focus:border-[#41533b]/50 focus:ring-2 focus:ring-[#41533b]/30 placeholder:text-[#41533b]/40 dark:placeholder:text-[#1D281E]/50 inset-shadow-[0_0_15px_rgba(65,83,59,0.25)]";
const labelStyles = "flex text-left ml-2 mb-2 block font-semibold tracking-wide text-[#41533b] dark:text-neutral-300";

const ContactForm = () => {
  const navigate = useNavigate();

  const handleEmailSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailForm = e.currentTarget;
    if (!emailForm) return;
    const formData = new FormData(emailForm);

    const formEntries = formData.entries();
    const body = Object.fromEntries(formEntries);

    try {
      const res = await fetch('/api/email/send-email', {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      // const data = await res.json();
      const responseText = await res.text();

      console.log("Response status:", res.status);
      console.log("Response body:", responseText);

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(`Server returned a non-JSON response: ${responseText}`);
      }

      if (!res.ok) {
        throw new Error(data.message || "Unable to send email")
      };

      // return data;
      navigate("/homehub");
    } catch (err) {
      console.error("Email submission error: ", err);
    }
  };

  return (
    <>
      <section className='relative flex flex-col bg-[url("/images/background.webp")] dark:bg-[url("/images/background-bleached.webp")]
        bg-no-repeat bg-left sm:bg-center lg:bg-right bg-cover text-center 
        w-full no-select space-y-25 z-0 lg:landscape:min-h-screen lg:portrait:min-h-[calc(100dvh-5rem)]'
      >
        <div className="pointer-events-none min-h-[103%] absolute inset-0 dark:bg-[#41533b]/70 z-5" />
        <article aria-label="Email / Contact" className="flex flex-col items-center justify-center
          text-[#41533b] dark:text-neutral-300 space-y-10 backdrop-blur-lg border border-white dark:border-neutral-300/20
          w-full max-w-6xl mx-auto mb-10 px-8 pt-8 pb-4 z-10"
        >
          <h1 className="flex flex-col sm:flex-row text-3xl sm:text-5xl font-bold">
            <div className="flex flex-row gap-2 items-center">
              <FaTree className=""/>
              <GiForkKnifeSpoon className="-translate-x-2.5 " /> 
              <span className="hidden sm:inline-flex">Peaky Blogger Comms</span>
              <span className="inline-flex sm:hidden">P.B. Comms</span>
            </div> 
          </h1>
          <h2 className="max-w-6xl font-medium tracking-wider">If you have any questions and would like them answering directly, please email my assistant</h2>
        </article>

        <article className='flex justify-between items-center w-full max-w-6xl mx-auto my-2 px-2 sm:px-10 lg:px-36 lg:portrait:px-20 text-[#41533b] dark:text-neutral-300 text-[10px] sm:text-[12px] font-mono font-bold tracking-[2px] z-10'>
          <div className='uppercase'>
            // <span className="hidden sm:inline-flex">SECTOR:</span> SEND TRANSMISSION
          </div>
          <div>
            <span className="hidden sm:inline-flex">STATUS:</span> ESTABLISH COMMS
          </div>
        </article>
        <article className="relative mx-auto mb-10 w-full max-w-4xl overflow-hidden rounded-2xl
          border dark:border border-[#41533b]/50 dark:border-white/30 bg-[#f4f1e8]/70 dark:bg-[#41533b] p-6 backdrop-blur-md
          shadow-lg inset-shadow-[0_0_30px_rgba(65,83,59,0.85)] dark:inset-shadow-[0_0_26px_rgba(205,215,190,0.65)]
          sm:p-10 z-10"
        >
          <div className="relative -top-3 sm:-top-5 h-9 w-full">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 36"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              {/* Contrasting file section */}
              <path
                d="M1 1 H400 L440 32 H999 V11 Q999 1 975 2 H1 Z"
                fill="#ded7c1"
              />

              {/* File outline */}
              <path
                d="M1 1 H400 L440 32 H999"
                fill="none"
                stroke="#41533b"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative flex h-full items-center justify-end px-4 pb-1">
              <span className="relative right-5 sm:right-10 font-mono text-[10px] sm:text-base font-bold
                tracking-[2px] text-[#41533b]"
              >
                Email Peaky Blogger
              </span>
            </div>
          </div>
          <div className="relative flex justify-start -top-3 -left-2 text-xs 
            font-mono font-bold tracking-[2px] text-[#41533b] dark:text-neutral-300"
          >
            <div className="relative bottom-8 left-6 sm:left-2 ml-2">
              <div className="inline-block sm:hidden">PB. OPS. \\</div>
              <div className="hidden lg:inline-block">PB. OPS.</div>
              <div className="hidden sm:inline-block lg:hidden">PEAKYBLOGGER OPS \\</div>
            </div>
          </div>
          {/* Heading */}
          <header className="mb-8 border-b border-[#41533b]/20 pb-5 text-center">
            <h1 className="flex flex-wrap items-center justify-center gap-3
              text-2xl font-bold tracking-wide text-[#41533b] dark:text-neutral-300 sm:text-3xl"
            >
              <MailOpenIcon size={32}/>
              Email Me
              <InboxIcon size={32}/>
            </h1>
          </header>

          {/* Email form */}
          <form onSubmit={handleEmailSubmit} className="space-y-5" >
            <div>
              <label className={labelStyles} htmlFor="name">
                Name
              </label>
              <input className={inputStyles} type="text" name="name"
                id="name" autoFocus required placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className={labelStyles} htmlFor="email">
                Email Address
              </label>
              <input className={inputStyles} type="email" name="email"
                id="email" required placeholder="your@email.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className={labelStyles} htmlFor="phone">
                Phone Number
              </label>
              <input className={inputStyles} type="tel" name="phone"
                id="phone" required placeholder="Your phone number"
              />
            </div>

            {/* Message */}
            <div>
              <label className={labelStyles} htmlFor="message">
                Message
              </label>
              <textarea className={`${inputStyles} min-h-36 resize-y`}
                name="message" id="message" rows={5} required
                placeholder="What's on your mind?"
              />
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-4">
              <button type="submit" className="group w-50 gap-5 inline-flex items-center justify-between rounded-md border
              border-[#41533b]/70 bg-[#41533b]/90 dark:bg-[#1D281E]/90 px-4 py-3 text-sm font-bold 
                tracking-[0.15em] text-white dark:text-neutral-300 shadow-[3px_3px_3px_#41533b] 
                inset-shadow-[0_0_10px_rgba(255,255,255,0.2)] transition-all duration-200
                hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none hover:bg-[#34432f]
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#41533b]"
              >
                Email Me
                <MailsIcon size={20} />
              </button>
            </div>
          </form>
        </article>

      </section>
    </>
  );
};

export default ContactForm;