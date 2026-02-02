import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center bg-custom overflow-hidden">
      {/* Main Content */}
      <main className="
        relative z-10 flex w-full max-w-[512px] flex-col items-center
        px-4
      ">
        {/* Profile Image */}
        <div className="
          mb-4
          sm:mb-6
          md:mb-10
        ">
          <Image
            src="/hero.png"
            alt="Profile"
            width={110}
            height={110}
            className="
              rounded-full
              w-[80px] h-[80px]
              sm:w-[90px] sm:h-[90px]
              md:w-[110px] md:h-[110px]
            "
            priority
          />
        </div>

        {/* Tagline */}
        <h1 className="
          mb-4
          sm:mb-6
          text-center font-medium
          text-lg
          sm:text-xl
          md:text-2xl
          lg:text-3xl
        ">
          Crafting visual identities
          <br />
          and digital experiences.
        </h1>

        {/* Links */}
        <div className="
          w-full flex flex-col max-w-md gap-2
          mb-6
          sm:mb-8
          md:mb-10
        ">
          
          {/* Website Link */}
          <a
            href="https://www.inozemtsevco.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between w-full p-4 bg-[#f0f0f6] hover:bg-[#f5f5f5] rounded-3xl transition-all duration-200 ease-out"
          >
            <div className="flex items-center gap-5">
              <div className="w-11 h-11 bg-[#282828] rounded-xl flex items-center justify-center">
                <Image
                  src="/icon-site.png"
                  alt="Website"
                  width={30}
                  height={30}
                  className=""
                />
              </div>
              <span className="text-xl font-bold">Website</span>
            </div>
            <span className="max-w-[90px] w-full text-center py-2.5 bg-black text-white text-sm font-medium rounded-full">
              Explore
            </span>
          </a>

          {/* Behance Link */}
          <a
            href="https://www.behance.net/ivaninozemcev"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between w-full p-4 bg-[#f0f0f6] hover:bg-[#f5f5f5] rounded-3xl transition-all duration-200 ease-out"
          >
            <div className="flex items-center gap-5">
              <div className="w-11 h-11 bg-[#282828] rounded-xl flex items-center justify-center">
                <Image
                  src="/icon-behance.png"
                  alt="Behance"
                  width={28}
                  height={19}
                  className=""
                />
              </div>
              <span className="text-xl font-bold">Behance</span>
            </div>
            <span className="max-w-[90px] w-full text-center py-2.5 bg-black text-white text-sm font-medium rounded-full">
              Explore
            </span>
          </a>

          {/* Work with me Link */}
          <a
            href="mailto:inozemtsevco@gmail.com"
            className="group flex items-center justify-between w-full p-4 bg-[#f0f0f6] hover:bg-[#f5f5f5] rounded-3xl transition-all duration-200 ease-out"
          >
            <div className="flex items-center gap-5">
              <div className="w-11 h-11 bg-[#282828] rounded-xl flex items-center justify-center">
                <Image
                  src="/icon-book.png"
                  alt="Work with me"
                  width={30}
                  height={30}
                  className=""
                />
              </div>
              <span className="text-xl font-bold">Work with me</span>
            </div>
            <span className="max-w-[90px] w-full text-center py-2.5 bg-black text-white text-sm font-medium rounded-full">
              Book now
            </span>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center text-xs sm:text-sm leading-snug">
          <p className="max-w-[320px] sm:max-w-[360px] md:max-w-[420px] mb-3">
            We collaborate with forward-thinking businesses to shape
            and amplify their brands.
          </p>
          <p>andere lab</p>
          <p>est.2025</p>
        </div>
      </main>
    </div>
  );
}

