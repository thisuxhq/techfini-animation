import React, { useEffect } from "react";
import { gsap } from "gsap";

export default function LogoJunctionIllustration() {
    useEffect(() => {
        const tl = gsap.timeline({ repeat: -1 });

        function fadeOutDots() {
            gsap.to("circle", {
                opacity: 0,
                duration: 0.5,
                ease: "power1.inOut",
                onComplete: () => {
                    gsap.set("circle", { opacity: 1 });
                },
            });
        }

        const paths = [
            { id: "dot1", cx: 0.666992, cy: 142.996, path: "M0.666992 142.996 L146.19 75.9053" },
            { id: "dot2", cx: 2.16699, cy: 5.99609, path: "M2.16699 5.99609 L146.19 75.9053" },
            { id: "dot3", cx: 398.667, cy: 95.5, path: "M398.667 95.5 L146.19 75.9053" },
        ];

        paths.forEach(({ id, cx, cy, path }) => {
            const circle = document.querySelector(`circle[cx='${cx}'][cy='${cy}']`);
            tl.to(circle, {
                motionPath: {
                    path,
                    align: path,
                    alignOrigin: [0.5, 0.5],
                },
                duration: 2,
                ease: "power1.inOut",
            });
        });

        tl.add(fadeOutDots);
    }, []);

    return (
        <svg width="406" height="150" viewBox="0 0 406 150" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" transform="matrix(0.906308 -0.422618 0.898794 0.438371 146.19 75.9053)" fill="#000200" />
            <rect width="40" height="40" transform="matrix(0.906308 -0.422618 0.898794 0.438371 73.9863 75.2754)" fill="#000200" />
            <rect width="40" height="40" transform="matrix(0.906308 -0.422618 0.898794 0.438371 109.938 92.8105)" fill="#000200" />

            <circle cx="0.666992" cy="142.996" r="0.5" fill="#9AE600" />
            <circle cx="2.16699" cy="5.99609" r="0.5" fill="#9AE600" />
            <circle cx="398.667" cy="95.5" r="0.5" fill="#9AE600" />
        </svg>
    );
}