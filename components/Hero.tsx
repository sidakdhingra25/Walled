"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Sparkles, Heart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Caveat_Brush } from "next/font/google";
import Image from "next/image";
import { Badge } from "./ui/badge";

type Props = {};

const caveat = Caveat_Brush({
  subsets: ["latin"],
  weight: "400",
});

const Hero = (props: Props) => {
  const text1 = "Seamlessly generate priority".split(" ");
  const text2 = "to-do wallpapers".split(" ");

  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  useEffect(() => {
    // Load like state from localStorage
    const savedLikeState = localStorage.getItem("walled-liked");
    const savedLikeCount = localStorage.getItem("walled-like-count");

    if (savedLikeState === "true") {
      setIsLiked(true);
    }

    if (savedLikeCount) {
      setLikeCount(parseInt(savedLikeCount, 10));
    } else {
      // Initialize with a default count if not set
      setLikeCount(0);
    }
  }, []);

  const handleLike = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    localStorage.setItem("walled-liked", newLikedState.toString());

    // Update like count
    const newCount = newLikedState ? likeCount + 1 : Math.max(0, likeCount - 1);
    setLikeCount(newCount);
    localStorage.setItem("walled-like-count", newCount.toString());
  };

  return (
    <div className="my-36 flex flex-col justify-center items-center gap-10 relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.35,
        }}
      >
        <Badge variant={"secondary"}>
          <div className="rounded-full bg-green-400 h-[8px] w-[8px] inline-block mr-2"></div>
          <div className="absolute animate-ping rounded-full bg-green-400 h-[8px] w-[8px] mr-2 "></div>
          Version 1.0 Released
        </Badge>
        <Image
          src="/dotted-arrow.png"
          height={90}
          width={90}
          alt="arrow"
          className="left-10 rotate-45 bottom-5 hidden md:absolute lg:block select-none"
          draggable="false"
        />
        <Image
          src="/curve-arrow.png"
          height={90}
          width={90}
          alt="arrow"
          className="hidden lg:block md:absolute right-5 rotate-180 top-32 select-none"
          draggable="false"
        />
      </motion.div>
      <div className="flex flex-col gap-3 sm:gap-4">
        <h1 className="flex gap-2 font-extrabold text-3xl sm:text-5xl mx-auto text-center w-full justify-center flex-wrap max-w-3xl">
          {text1.map((el, i) => (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.35,
                delay: i / 10,
              }}
              key={i}
            >
              {el === "priority" ? (
                <span className=" text-red-500">{el}</span>
              ) : (
                <>{el}</>
              )}
            </motion.span>
          ))}
        </h1>
        <h1 className="text-3xl flex gap-2 font-extrabold sm:text-5xl mx-auto text-center max-w-3xl">
          {text2.map((el, i) => (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.35,
                delay: i / 10,
              }}
              key={i}
            >
              {el === "to-do" ? (
                <span className={`${caveat.className}`}>{el}</span>
              ) : (
                <>{el}</>
              )}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="leading-7 sm:text-lg text-base [&:not(:first-child)]:mt-6 mx-auto text-center max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.35,
          }}
        >
          Transform your task list into a dynamic, motivating backdrop. Stay
          focused and inspired, every time you unlock your screen.
        </motion.p>
      </div>

      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.35,
        }}
      >
        <Link href="/editor">
          <Button className="flex rounded-full items-center gap-2" size="sm">
            <Sparkles height={15} width={15} fill="#fff" />
            Start a project
          </Button>
        </Link>

        <Button
          className="flex rounded-full items-center gap-2"
          size="sm"
          variant="link"
          onClick={handleLike}
        >
          <Heart
            width={20}
            height={20}
            fill={isLiked ? "#ef4444" : "none"}
            stroke={isLiked ? "#ef4444" : "currentColor"}
            className={isLiked ? "text-red-500" : ""}
          />
          {isLiked ? "Liked" : "Like"}
        </Button>
      </motion.div>
    </div>
  );
};

export default Hero;
