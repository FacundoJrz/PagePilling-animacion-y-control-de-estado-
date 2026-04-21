import React, { useState, Children, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const variants = {
    initial: ({direction, duration, isFirst}) => ({
        y: isFirst? 0 : (direction === 'up' ? 1000 : -1000),
        transition: { duration: isFirst ? 0 : duration }
    }),
    entry: ({duration}) => ({
        y: 0,
        zIndex: 10,
        transition: { duration }
    }),
    exit: ({direction, duration}) => ({
        y: direction === 'up' ? -1024 : 1024,
        zIndex: 0,
        transition: { duration }
    })
}
export const  PagePiling = ({children, pagina, setPagina}) => {
    const [direction, setDirection] = useState('');
    const animating = useRef(false);
    const isFirstRender = useRef(true);
    const paginas = Children.map(children, (child) => child);

    useEffect(() => {
        isFirstRender.current = false;
        
    },[])
    const scrollHandler  = useCallback((e) => {
        if(!animating.current) {
            animating.current = true;
            if(e.deltaY > 0) {
                setPagina((pagina) => (pagina + 1) % paginas.length);
                setDirection('up');
            } else if(e.deltaY < 0) {
                setPagina((pagina) => (pagina - 1 + paginas.length) % paginas.length);
                setDirection('down');
            }
        }
        
    },[paginas.length])
    useEffect(() => {
        document.addEventListener("wheel", scrollHandler);
        return () => {
            document.removeEventListener("wheel", scrollHandler);
        }
    }, [scrollHandler])


    return (
        <>
        
        <AnimatePresence
        custom={{direction, duration: 0.6, isFirst: isFirstRender.current && pagina === 0}}>
        <motion.div className="page"
        key={pagina}
        initial= "initial"
        animate= "entry"
        exit= "exit"
        custom={{direction, duration: 0.6, isFirst: isFirstRender.current && pagina === 0}}
        variants={variants}
    
        onAnimationComplete={(definition) => {
            if(definition === "exit") {
                animating.current = false;
            }
        }}>
            {paginas[pagina]}
        </motion.div>
        </AnimatePresence>
        </>
        
    )
}

export default PagePiling;