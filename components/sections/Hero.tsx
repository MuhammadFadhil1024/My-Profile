import react from "react";

export default function Hero() {
  return (
    <section className="py-10 md:py-20 bg-white">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-medium text-gray-900 italic">Hi there!</h1>
        <h2 className="text-5xl md:text-6xl font-medium text-gray-700 mt-4">
            I'am a <span className="text-indigo-600 text-5xl md:text-6xl font-bold">Web Programmer</span>
        </h2>
      </div>
    </section>
  );
}
