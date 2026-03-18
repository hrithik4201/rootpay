import { AnimatePresence, motion } from "framer-motion";
import hero from "../assets/rootpay-hero.png";
import bgImage from "../assets/layout-bg.png";
import { ProgressBar } from "../components/ui/ProgressBar";

export function AuthLayout({
  stepIndex,
  showProgress,
  stepKey,
  children,
}: {
  stepIndex: number;
  showProgress: boolean;
  stepKey: string | number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="relative h-svh w-full overflow-hidden bg-(--bg) bg-cover bg-bottom"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="mx-auto flex min-h-svh max-w-[1380px] flex-col px-6 py-6 lg:flex-row lg:items-stretch">
        <aside className="flex flex-1 flex-col justify-between py-2 lg:py-6">
          <div className="pt-6 lg:pt-10">
            <div className="text-2xl font-light text-(--text)">
              Let’s get started
            </div>
            <h1 className="mt-3 text-4xl font-bold tracking-[-0.02em] text-(--text) lg:text-5xl">
              Create your account
            </h1>
            <p className="mt-3 text-base font-normal text-(--text)">
              Follow the steps to create your account
            </p>
          </div>

          <div className="mt-10 flex justify-center pb-4 lg:pb-0">
            <img
              src={hero}
              alt=""
              className="h-auto w-full max-w-full select-none"
              draggable={false}
            />
          </div>
        </aside>

        <main className="flex flex-1 items-stretch overflow-hidden">
          <div className="flex w-full flex-col overflow-hidden">
            {showProgress ? (
              <div className="flex justify-center">
                <ProgressBar value={stepIndex - 1} max={4} />
              </div>
            ) : null}

            <div className="flex-1 overflow-hidden rounded-xl bg-(--panel-bg) px-8 py-7 shadow-(--shadow-card) lg:px-10 lg:py-9">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stepKey}
                  className="flex h-full flex-col"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default AuthLayout;
