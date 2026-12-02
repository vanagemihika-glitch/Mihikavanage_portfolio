import { createContext, useContext } from 'react';

/** Becomes true once the zoom-parallax entrance hands over to the page. */
export const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);
