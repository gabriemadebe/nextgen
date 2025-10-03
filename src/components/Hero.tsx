import React from 'react';
import {motion} from 'framer-motion';

const Hero:React.FC = () => {
    const containerVariants={
        hidden:{opacity:0},
        visible:{
            opacity:1,
            transition:{
                delayChildren:0.3,
                staggerChildren:0.2
            }
        }
    };

    const itemVariants={
        hidden:{ y: 20,opacity:0},
        visible:{
            y:0,
            opacity:1
        }
    };

    return(
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/*animated background*/}
            <div className="absolute inset-0 gradient-bg opacity-10"/>

            {/*floating shapes*/}
            <div className="absolute top-20 left-20 w-20 h-20 bg-blue-500 rounded-full mx-blend-multiply
            filter blur-xl opacity-20 animate"/>
            <div className="absolute top-40 right-32 w-24 h-24 bg-purple-500 rounded-full mx-blended multiply
            filter blur-xl opacity-20 animate-float" style={{animationDelay:'2s'}}/>
            <div className="absolute bottom-32 left-32 w-16 h-16 bg-pink-500 roundd-full mx-blended-multiply
            filter blur-xl opacity-20 animate-float" style={{animationDelay:"4s"}}/>

            <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="container mx-auto px-6 text-center z-10">
                <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold mb-6">
                    Hello,I'm{''}
                    <span className="bg-gradient-to-r from-blue-600 to purple-600 bg-clip-text text-transparent">
                        Gabriel Madebe
                    </span>
                </motion.h1>

                <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                    Full-stack Developer and Machine Learning Expert
                </motion.p>
                <motion.p
                variants={itemVariants}
                className="text-1g text-gray-500 dark:txt-gray-400 mb-12 max-w-3xl mx-auto">
                    I create impressive,functional web applications and intelligent machine learning solutions
                    that solve real-world problems
                </motion.p>
                <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                    whileHover={{scale:1.05}}
                    whileTap={{scale:0.95}}
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to purple-600 text-white rounded-1g
                    font-semibold shadow-1g hover:shadow-xl transition-shadow">
                        View Projects
                    </motion.button>
                    <motion.button
                    whileHover={{scale:1.05}}
                    whileTap={{scale:0.95}}
                    className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700
                    dark:text:gray-300 rounded-1g font-semibold hover:border-blue-600 hover:text-blue-600
                    transition-colors">
                        Contact Me
                    </motion.button>
                </motion.div>
            </motion.div>

            {/*scroll indicator*/}
            <motion.div
            initial={{opacity:0}}
            animate={{opacity:1}}
            transition={{delay:1.5}}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <motion.div
                animate={{ y:[0,10,0]}}
                transition={{ duration:2,repeat:Infinity}}
                className="w-6 h-10 border-gray-400 dark:border-gray-60 rounded-full flex justify-center">
                    <motion.div
                    animate={{ y:[0,12,0,0]}}
                    transition={{ duration:2,repeat:Infinity}}
                    className="w-1 h-3 bg-gray-400 dark:gray-600 rounded-full mt-2">

                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;