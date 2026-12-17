import Head from "next/head";
import HomePage from "./home";

export default function Home() {
  return (
    <>
      <Head>
        <title>Comptware | AI-Driven Software Development</title>
        <meta
          name="description"
          content="Comptware is an AI-driven software company. We build web, mobile and cloud products fast, and we run cloud, DevOps and network security."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Comptware | AI-Driven Software Development"
        />
        <meta
          property="og:description"
          content="Comptware is an AI-driven software company. We build web, mobile and cloud products fast, and we run cloud, DevOps and network security."
        />
        {/* Uncomment and replace with your actual meta image when available */}
        {/* <meta
          property="og:image"
          content="https://comptware.com/meta-image.jpg"
        /> */}

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@comptware" />
        <meta name="twitter:creator" content="@comptware" />
        <meta
          name="twitter:title"
          content="Comptware | AI-Driven Software Development"
        />
        <meta
          name="twitter:description"
          content="Comptware is an AI-driven software company. We build web, mobile and cloud products fast, and we run cloud, DevOps and network security."
        />
        {/* Uncomment and replace with your actual meta image when available */}
        {/* <meta
          name="twitter:image"
          content="https://comptware.com/meta-image.jpg"
        /> */}
        <meta name="twitter:image:width" content="1024" />
        <meta name="twitter:image:height" content="512" />
        <meta
          name="twitter:image:alt"
          content="Comptware: AI-driven software development"
        />

        <meta name="twitter" content="summary_large_image" />
        <link rel="apple-touch-icon" href="/favicon/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="w-full">
        <HomePage />
      </main>
    </>
  );
}
