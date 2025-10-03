import React from 'react';
import {motion} from 'framer-motion';
import{useInView} from 'react-intersection-observer';
import{services} from '../data/portfolioData';


const Services:React.FC = () => {
    const[ref, inView]=useInView({
        threshold: 0.1,
        triggerOnce:true
    });

    const containerVariants={
        hidden:{opacity:0},
        visible:{
            opacity:1,
            ttransition:{
                staggerChildren:0.2
            }
        }
    };
    const cardVariants={
        hidden:{ y:20,opacity:0},
        vissible:{
            y: 0,
            opacity:1
        },
        hover:{
            y: -10,
            scale:1.02,
            transition:{
                duration:0.3
            }
        }
    };
    return(
        <section id="services" className="py-20 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-6">
                <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? "visible":"hidden"}
                className="max-w-6xl mx-auto">
                    <motion.h2
                    variants={containerVariants}
                    className="text-4xl font-bold text-center mb-4">
                        Service and Skills
                    </motion.h2>

                    <motion.div
                    variants={containerVariants}
                    className="w-24 h-1 bg-gradient-to-r from-blue-600 to purple-600 mx-auto mb-12"/>
                    <div className="grid md:grid-cols-2 1g:grid-cols-4 gap-8">
                        {services.map((service)=>(
                         <motion.div
                         key={service.id}
                         variants={cardVariants}
                         whileHover="hover"
                         className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 shadow-1g hover:shadow-xl
                         transition-shadow border border-gray-200 dark:border-gray-700">
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                                {service.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {service.technologies.map((tech)=>(
                                    <span
                                    key={tech}
                                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200
                                    text-sm rounded-full">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                         </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Services;







