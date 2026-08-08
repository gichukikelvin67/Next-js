import Image from "next/image";

function Hero(){
    return(
        <section className="fade-in min-h-screen flex flex-col justify-center items-center text-center px-6">

            <Image
            src="/image/profile.jpg"
            alt="profile"
            width={250}
            height={250}
            className="hero-image"
            />

            <h1 className="text-6xl font-bold mt-8 text-slate-900">
                Kelvin Kariuki
            </h1>
            <p className="text-xl mt-5 max-w-2xl">
                Full Stack Web Developer specializing in Mongo,
                Express,React and Node.
            </p>
            <button className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full">
                View Projects
            </button>
        </section>
    )
}
export default Hero;