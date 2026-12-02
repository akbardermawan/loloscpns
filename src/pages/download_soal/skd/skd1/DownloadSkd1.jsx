import React, { useEffect, useRef } from "react";
import { LuDownload } from "react-icons/lu";

const DownloadSkd1 = () => {
  const adsLoaded = useRef(false);

  useEffect(() => {
    if (adsLoaded.current) return;
    adsLoaded.current = true;

    // Helper untuk membuat script iklan
    const createScript = (id, src, container, onLoad) => {
      if (document.getElementById(id)) {
        if (onLoad) onLoad();
        return;
      }

      const script = document.createElement("script");
      script.id = id;
      script.async = true;
      script.dataset.cfasync = "false";
      script.src = src;

      if (onLoad) {
        script.onload = onLoad;
      }

      container.appendChild(script);
    };

    // IKLAN 1 - Native Banner
    const firstContainer = document.getElementById(
      "container-3e6a8b566d88898a7b592eb0a7c4242a",
    );

    if (firstContainer) {
      createScript(
        "native-banner-script-1",
        "https://bauval.org/21/3e6a8b566d88898a7b592eb0a7c4242a",
        firstContainer,
      );
    }

    // IKLAN 2 - Iframe 400x300
    const secondContainer = document.getElementById(
      "container-37022fdab199af4b334488eeae4d8fac",
    );

    const loadSecondAd = () => {
      if (!secondContainer) return;

      if (document.getElementById("native-banner-script-2")) {
        loadThirdAd();
        return;
      }

      window.atOptions = {
        key: "bb09e520a6a01af54f3d191c766c0794",
        format: "iframe",
        height: 300,
        width: 400,
        params: {},
      };

      createScript(
        "native-banner-script-2",
        "https://bauval.org/21/37022fdab199af4b334488eeae4d8fac",
        secondContainer,
        loadThirdAd,
      );
    };

    // IKLAN 3 - Iframe 400x300
    const thirdContainer = document.getElementById(
      "container-0018dc2fe2938c3a258a91491cf1df7e",
    );

    const loadThirdAd = () => {
      if (!thirdContainer) return;

      if (document.getElementById("native-banner-script-3")) return;

      window.atOptions = {
        key: "0018dc2fe2938c3a258a91491cf1df7e",
        format: "iframe",
        height: 300,
        width: 400,
        params: {},
      };

      createScript(
        "native-banner-script-3",
        "https://bauval.org/21/0018dc2fe2938c3a258a91491cf1df7e",
        thirdContainer,
      );
    };

    // Jalankan iklan kedua dan ketiga secara berurutan
    loadSecondAd();
  }, []);

  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 px-3">
      {/* JUDUL */}
      <h1 className="text-xl md:text-2xl font-bold text-center text-gray-800">
        Semoga Lolos CPNS
      </h1>

      {/* IKLAN PERTAMA */}
      <aside className="w-full flex flex-col items-center py-4">
        <div className="text-center mb-2">
          <p className="text-xs text-gray-400">Iklan</p>
          <p className="text-sm text-gray-400">
            Maaf ngiklan admin pingin beli cilok 😁
          </p>
        </div>

        <div
          id="container-3e6a8b566d88898a7b592eb0a7c4242a"
          className="w-full min-h-[100px] flex justify-center items-center"
        />
      </aside>

      {/* TOMBOL DOWNLOAD */}
      <div className="flex flex-col items-center gap-3 py-3">
        <a
          href="/pdf/skd1.pdf"
          download="SKD1.pdf"
          title="Download SKD 1"
          className="
            inline-flex items-center justify-center gap-2
            px-6 py-3
            bg-blue-600 text-white
            font-semibold text-sm
            rounded-lg shadow-md
            transition-all duration-300
            hover:bg-blue-700 hover:shadow-lg
            hover:-translate-y-1
            active:scale-95
            focus:outline-none focus:ring-4 focus:ring-blue-300
          "
        >
          <LuDownload className="w-5 h-5" />
          Download File SKD 1
        </a>
      </div>

      {/* IKLAN KEDUA DAN KETIGA */}
      <aside className="w-full flex flex-col items-center gap-6 py-4">
        {/* IKLAN KEDUA */}
        <div className="w-full flex flex-col items-center">
          <p className="text-xs text-gray-400 mb-2">Iklan</p>

          <div
            id="container-37022fdab199af4b334488eeae4d8fac"
            className="w-full  min-h-[300px] flex justify-center items-center"
          />
        </div>

        {/* IKLAN KETIGA */}
        <div className="w-full flex flex-col items-center">
          <p className="text-xs text-gray-400 mb-2">Iklan</p>

          <div
            id="container-0018dc2fe2938c3a258a91491cf1df7e"
            className="w-full  min-h-[300px] flex justify-center items-center"
          />
        </div>
      </aside>
    </div>
  );
};

export default DownloadSkd1;
