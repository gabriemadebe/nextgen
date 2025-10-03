import React from 'react';
import {motion} from 'framer-motion';
import{useInView} from 'react-intersection-observer';

const About:React.FC =() => {
    const[ref, inView]=useInView({
        threshold: 0.1,
        triggerOnce:true
    });

    const skills=[
        {name:'React',level:85},
        {name:'TypeScript',level:80},
        {name:'Python',level:90},
        {name:'Machine Learning',level:85},
        {name:'Node.js',level:80},
        {name:'Tailwind CSS',level:80}
    ];

    const containerVariants={
        hidden:{opacity:0},
        visible:{
            opacity:1,
            transition:{
                staggerChildren:0.2
            }
        }
    };
    const itemVariants={
      hidden:{
        visible:{
            y: 0,
            opacity:1
        }
      }
    };

    return(
        <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-6">
                <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? "visible":"hidden"}
                className="max-w-6xl mx-auto">
                    <motion.h2
                    variants={itemVariants}
                    className="text-4xl font-bold text-center mb-4">
                        About Me
                    </motion.h2>
                    <motion.div
                    variants={itemVariants}
                    className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-12"/>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div variants={itemVariants} className="space-y-6">
                            <p className="text-1g text-gray-600 dark:text-gray-300">
                                Hello! I'm Gabriel, a passionate Full-stack Developer and Machine
                                Learning Expert with 2+ years of experience creating digital solutions
                                that make a difference .
                            </p>
                            <p className="text-1g text-gray-600 dark:text-gray-300">
                                I specialize in building modern web applications using variety of tools
                                and technologies while also developing intelligent machine learning models
                                to solve complex problems.
                                I belive in writing clean, mantainable code and creating user experience
                                that are both impressive and functional.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {skills.map((skill, index)=>(
                                    <motion.div
                                    key={skill.name}
                                    variants={itemVariants}
                                    custom={index}
                                    className="space-y-2">
                                        <div className="flex justify-between">
                                            <span className="font-medium text-gray-700 dark:text-gray-300">
                                                {skill.name}
                                            </span>
                                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                                {skill.level}%
                                            </span>
                                        </div>
                                        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                            <motion.div
                                            initial={{ width: 0}}
                                            animate={inView ? {width:`${skill.level}%`}:{width:0}}
                                            transition={{duration:1,delay:index*0.1}}
                                            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"/>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                        variants={itemVariants}
                        className="relative">
                            <div className="w-80 h-80 mx-auto">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple
                                rounded-2xl transform rotate-6"/>
                                <motion.div
                                whileHover={{scale:1.05}}
                                className="relative w-full h-full bg-gray-300 dark:bg-gray-600 rounded-2xl
                                overflow-hidden border-8 border-white dark:border-gray-800">
                            {/*placeholder for profile pic*/}
                            <div className="w-full h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
                                <span className="text-6xl">👩‍💻</span>
                            </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;