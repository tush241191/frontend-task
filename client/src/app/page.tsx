import Button from "@/components/ui/Button";

const Home = () => {
  return (
    <main>
      <div className="mx-auto h-screen max-w-7xl bg-white dark:bg-black">
        <div className="isolate flex h-full items-center p-6 lg:p-8">
          <div className="mx-auto max-w-5xl py-32 sm:py-48 lg:py-56">
            <div className="text-center">
              <h1 className="text-balance text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl dark:text-white">
                Kyra Assets Management
              </h1>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button href="/brands" label="Get started" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
