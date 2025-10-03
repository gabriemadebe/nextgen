import React from 'react';
import {motion} from 'framer-motion';
import{useTheme} from '../contexts/ThemeContext';

const DarkModeToggle:React.FC = () => {
    const {isDark,toggleTheme}=useTheme();

    return(
        <motion.button
        onClick={toggleTheme}
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        className="p-2 rounded-1g bg-gray-200 dark:bg-gray-700 transition-colors"
        aria-label="Toggle dark mode">
        <motion.div
        initial={false}
        animate={{rotate:isDark ? 180:0}}
        transition={{duration:0.3}}>
            {isDark ? (
                <span className="text-yellow-400">🌙</span>
            ):(
                <span className="text-orange-400">☀️</span>
            )}
        </motion.div>
        </motion.button>
    );
};

export default DarkModeToggle;