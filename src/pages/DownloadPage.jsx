import React from "react";
import { motion } from "framer-motion";
import { FaGooglePlay, FaApple } from "react-icons/fa";
import Lottie from "lottie-react";
import syriaMap from "../assets/web home animation.json";
import { Helmet, HelmetProvider } from "react-helmet-async";

const DownloadPage = () => {
  return (
    <HelmetProvider>
      <>
        {/* SEO */}
        <Helmet>
          <title>تحميل تطبيق EzSouq مباشرة للأندرويد والآيفون</title>
          <meta
            name="description"
            content="قم بتنزيل تطبيق EzSouq للأندرويد والآيفون مباشرة! استمتع بأفضل تجربة تسوق في سوريا مع آخر الميزات والتحديثات."
          />
          <meta
            name="keywords"
            content="تحميل, EzSouq, تطبيق, أندرويد, iOS, سوريا"
          />
          <meta name="author" content="EzSouq" />
          <meta property="og:title" content="تحميل تطبيق EzSouq مباشرة" />
          <meta
            property="og:description"
            content="قم بتنزيل تطبيق EzSouq للأندرويد والآيفون مباشرة! استمتع بأفضل تجربة تسوق في سوريا مع آخر الميزات والتحديثات."
          />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://download.ezsouq.store" />
        </Helmet>

        {/* Page Content */}
        <div className="download-page flex flex-col md:flex-row items-center justify-center p-8 gap-8">
          {/* Left: Lottie Syria Map */}
          <div className="left w-full md:w-1/2">
            <Lottie animationData={syriaMap} />
          </div>

          {/* Right: Download Card */}
          <motion.div
            className="right card bg-white shadow-lg rounded-xl p-8 w-full md:w-1/2 flex flex-col gap-6"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              className="title text-2xl font-bold text-gray-800"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              حمل التطبيق مباشرة!
            </motion.h1>

            <motion.p
              className="description text-gray-600"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              استمتع بتجربة التطبيق على جهازك الأندرويد أو الآيفون. يمكنك تنزيل
              التطبيق مباشرة الآن.
            </motion.p>

            <motion.div
              className="buttons flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.a
                href="../../public/app-arm64-v8a-release.apk"
                download
                className="btn google-play flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 12px 25px rgba(0,0,0,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGooglePlay size={24} />
                تحميل أندرويد
              </motion.a>

              <motion.a
                href="https://apps.apple.com/your-app-id"
                target="_blank"
                rel="noopener noreferrer"
                className="btn app-store flex items-center justify-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg shadow hover:bg-black"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 12px 25px rgba(0,0,0,0.3)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaApple size={24} />
                تحميل iOS
              </motion.a>
            </motion.div>

            <motion.div
              className="message text-gray-500"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              يمكنك تحديث التطبيق لاحقًا للحصول على أحدث الميزات مباشرة من
              موقعنا.
            </motion.div>
          </motion.div>
        </div>
      </>
    </HelmetProvider>
  );
};

export default DownloadPage;
