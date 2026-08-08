import Link from "next/link";

function Navbar(){
        return(
            <nav className="glass sticky top-0 z-50">
                <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
                    <h1 className="text-3xl font-bold text-blue-600">
                        Kelvin Portfolio
                    </h1>
                    <div className="flex gap-8 text-lg font-medium">
                        <Link href="/">Home</Link>
                        <Link href="/about">About</Link>
                        <Link href="/projects">Projects</Link>
                        <Link href ="/contact">Contact</Link>
                    </div>
                </div>
            </nav>
        )
}
export default Navbar;