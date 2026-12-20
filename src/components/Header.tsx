import Navbar from "./Navbar.tsx";
import {useState} from "react";

const Header = () => {
    const [navOpen, setNavOpen] = useState(false);
    return (
        <header className="fixed top-0 left-0 z-40 flex items-center justify-center w-full h-20 bg-gradient-to-b from-zinc-900 to-zinc-900/0">
            <div className="flex items-center justify-between w-full max-w-screen-2xl mx-auto px-4 md:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
                <h1><a href="/" className="logo">
                    <img src="/images/logo.svg" width={40} height={40} alt="Nguyen Tien Dung"/>
                </a></h1>
                <div className="relative min-w-0 md:justify-self-center">
                    <button
                        type="button"
                        className="menu-btn md:!hidden"
                        aria-expanded={navOpen}
                        aria-controls="primary-navigation"
                        onClick={() => setNavOpen((prev) => !prev)}
                    >
                        {navOpen ? (
                            <svg
                                aria-hidden="true"
                                className="size-8 text-sky-400"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M5 5l14 14M19 5L5 19"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        ) : (
                            <span className="material-symbols-rounded">menu</span>
                        )}
                    </button>
                    <Navbar navOpen={navOpen} onNavigate={() => setNavOpen(false)}/>
                </div>
            </div>
        </header>
    )
}
export default Header