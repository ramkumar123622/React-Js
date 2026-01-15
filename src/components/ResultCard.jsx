import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResultCard({ item }) {
  return (
    <Card className=" relative max-w-md py-0 before:absolute before:size-full before:rounded-xl">
      <CardContent className="w-[18vw] h-75 relative bg-white rounded border border-black">
        <div className="h-full">
          {item.type == "photo" ? (
            <img
              className="h-full w-full object-cover object-center "
              src={item.src}
              alt=""
            />
          ) : (
            " "
          )}
          {item.type == "video" ? (
            <video
              className="h-full w-full object-cover object-center"
              autoplay
              loop
              muted
              src={item.src}
            ></video>
          ) : (
            " "
          )}
          {item.type == "gif" ? (
            <img
              className="h-full w-full object-cover object-center"
              src={item.src}
              alt=""
            />
          ) : (
            " "
          )}
        </div>
      </CardContent>
      <div className="absolute">
        <CardHeader className="text-primary-foreground w-full pt-6">
          <CardTitle>{item.title}</CardTitle>
        </CardHeader>
      </div>
    </Card>
    // <div className="w-[18vw] h-75 relative bg-white rounded border border-black">
    //   <div className="h-[70%]">
    //     {item.type == "photo" ? (
    //       <img
    //         className="h-full w-full object-cover object-center"
    //         src={item.src}
    //         alt=""
    //       />
    //     ) : (
    //       " "
    //     )}
    //     {item.type == "video" ? (
    //       <video
    //         className="h-full w-full object-cover object-center"
    //         autoplay
    //         loop
    //         muted
    //         src={item.src}
    //       ></video>
    //     ) : (
    //       " "
    //     )}
    //     {item.type == "gif" ? (
    //       <img
    //         className="h-full w-full object-cover object-center"
    //         src={item.src}
    //         alt=""
    //       />
    //     ) : (
    //       " "
    //     )}
    //   </div>
    //   <div
    //     id="bottom"
    //     classNeme=" h-[35%] w-full px-6 py-10 text-white absolute bottom-0 transparent"
    //   >
    //     <h2 className="texyt-xl ">{item.title}</h2>
    //   </div>
    // </div>
  );
}
