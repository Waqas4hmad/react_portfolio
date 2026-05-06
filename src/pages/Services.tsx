import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { IconContext } from "react-icons";
import { motion } from "framer-motion";

import { styles } from "../styles";

const offerings = [
    {
        title: "Full-Stack Web Development",
        description:
            "End-to-end web applications built with React, TypeScript, and modern Node.js back-ends. Authentication, dashboards, REST/GraphQL APIs, and database design.",
    },
    {
        title: "Responsive UI & Animation",
        description:
            "Pixel-accurate, accessible interfaces with Tailwind CSS, Framer Motion, and Three.js — optimized for mobile, tablet, and desktop.",
    },
    {
        title: "Login & Signup Systems",
        description:
            "Secure authentication flows with database integration, password recovery, and role-based access control.",
    },
    {
        title: "Performance & Code Reviews",
        description:
            "Audits of existing React/TypeScript code-bases, bundle-size optimization, and refactors that make your app faster and easier to maintain.",
    },
];

export const Services = () => {
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="relative z-0 bg-primary min-h-screen">
            <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center min-h-screen">
                <div
                    className={`mx-auto h-full w-full ${styles.padding} max-w-7xl relative z-0`}
                >
                    <div className="flex flex-row items-center">
                        <IconContext.Provider value={{ size: "1.5rem" }}>
                            <div
                                onClick={() => navigate("/")}
                                className="cursor-pointer text-white"
                            >
                                <FiArrowLeft />
                            </div>
                        </IconContext.Provider>
                        <p className="ml-4 text-white">Back</p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mt-10"
                    >
                        <p className={styles.sectionSubText}>What I offer</p>
                        <h1 className={styles.sectionHeadText}>Services.</h1>
                        <p className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">
                            Hands-on engineering help across the modern web
                            stack. Pick a service below or reach out directly
                            for something custom.
                        </p>
                    </motion.div>

                    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 pb-20">
                        {offerings.map((item, idx) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: 0.1 * idx,
                                }}
                                className="black-gradient rounded-2xl p-6 shadow-card"
                            >
                                <h2 className="text-white text-[22px] font-bold">
                                    {item.title}
                                </h2>
                                <p className="text-secondary text-[15px] mt-3 leading-[26px]">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    <div className="pb-16">
                        <Link
                            to="/#contact"
                            className="inline-block bg-tertiary py-3 px-6 rounded-xl text-white font-bold shadow-md shadow-primary hover:opacity-90"
                        >
                            Get in touch
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
