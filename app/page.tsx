"use client";
import Image from "next/image";


import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-start px-12 sm:px-24 bg-[#f9fafb]">
      <motion.p
        className="text-[#2563eb] mb-3 font-mono"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Hello there, I’m
      </motion.p>

      <motion.h1
        className="text-6xl sm:text-7xl font-poppins font-semibold mb-2 text-[#111827]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        Javier Bonilla
      </motion.h1>

      <motion.h2
        className="text-3xl sm:text-4xl text-[#f59e0b] mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Software Engineer & Builder
      </motion.h2>

      <motion.p
        className="max-w-xl text-lg text-[#4b5563]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        I'm a software engineer passionate about full-stack development,
        data engineering, and building efficient, elegant software in creative side projects.
      </motion.p>

      <motion.a
        href="mailto:bjavier@umich.edu"
        className="mt-8 inline-block bg-[#2563eb] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#1d4ed8] transition"
        whileHover={{ scale: 1.05 }}
      >
        Get in touch
      </motion.a>
    </main>
  );
}

// export default function Home() {
//   return (
//     <main className="min-h-screen bg-[#fefbea] text-[#403f3b] flex flex-col justify-center items-start p-12">
//       <p className="text-pink-600 font-mono mb-4">Hi, my name is</p>
//       <h1 className="text-6xl font-bold mb-2">Javier Bonilla.</h1>
//       <h2 className="text-5xl text-[#d72483] mb-4">I build software.</h2>
//       <p className="max-w-xl text-lg">
//         I'm a software engineer passionate about full-stack development,
//         data engineering, and creating clean, performant web experiences.
//       </p>
//     </main>
//   );
// }

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
