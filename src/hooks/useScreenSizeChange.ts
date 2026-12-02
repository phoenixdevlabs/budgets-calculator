import { useScreenStore } from "@/store/screenStore";
import { useEffect } from "react";

export const useScreenSizeChange = () => {
    const { setIsSmallScreen } = useScreenStore();

    useEffect(() => {
        const smallMediaQuery = window.matchMedia("(max-width: 850px)");
        const largeMediaQuery = window.matchMedia("(min-width: 851px)");

        const handleSmallScreenChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsSmallScreen(true);
            }
        };

        const handleLargeScreenChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsSmallScreen(false);
            }
        };

        smallMediaQuery.addEventListener("change", handleSmallScreenChange);
        largeMediaQuery.addEventListener("change", handleLargeScreenChange);

        return () => {
            smallMediaQuery.removeEventListener(
                "change",
                handleSmallScreenChange,
            );
            largeMediaQuery.removeEventListener(
                "change",
                handleLargeScreenChange,
            );
        };
    }, [setIsSmallScreen]);
};