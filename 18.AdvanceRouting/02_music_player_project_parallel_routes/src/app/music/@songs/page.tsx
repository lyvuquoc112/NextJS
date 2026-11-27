import { Clock, Heart } from "lucide-react";
import Link from "next/link";
import React from "react";

const SongsList = async () => {
  await new Promise((resolve) =>
    setTimeout(() => {
      resolve("Content is currently loading...");
    }, 2000),
  );

  const songs = [
    {
      id: 1,
      artist: "Sơn Tùng M-TP",
      title: "Chúng Ta Của Tương Lai",
      time: "4:11",
    },
    {
      id: 2,
      artist: "Đen",
      title: "Mang Tiền Về Cho Mẹ",
      time: "4:07",
    },
    {
      id: 3,
      artist: "Wren Evans",
      title: "Thích Em Hơi Nhiều",
      time: "3:10",
    },
    {
      id: 4,
      artist: "Vũ.",
      title: "Đông Kiếm Em",
      time: "4:26",
    },
    {
      id: 5,
      artist: "HIEUTHUHAI",
      title: "Ngủ Một Mình",
      time: "3:35",
    },
    {
      id: 6,
      artist: "MCK",
      title: "Tại Vì Sao",
      time: "3:22",
    },
    {
      id: 7,
      artist: "ERIK",
      title: "Có Chẳng Cần Cố",
      time: "3:48",
    },
    {
      id: 8,
      artist: "Hoàng Tôn",
      title: "Nụ Cười Em Là",
      time: "3:54",
    },
    {
      id: 9,
      artist: "JustaTee",
      title: "Đã Lỡ Yêu Em",
      time: "4:02",
    },
    {
      id: 10,
      artist: "MONO",
      title: "Waiting For You",
      time: "4:30",
    },
  ];

  return (
    <div className="w-[96%] mx-auto px-4">
      <h2 className="text-3xl text-black mt-8 font-bold mb-6">
        Songs Collection
      </h2>

      <ul className="space-y-4">
        {songs.map((song) => (
          <Link href={`/music/${song.id}`} key={song.id}>
            <li
              className="flex items-center justify-between p-3 hover:bg-[#2A2929]
          rounded-md cursor-pointer transition-all duration-200 ease-in-out transform
          hover:scale-105"
            >
              <div className="flex items-center gap-5">
                <img
                  src="https://tse3.mm.bing.net/th/id/OIP.CWyM8RD1Xk4azY8xH9kMxwHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt={song.title}
                  className="h-16 w-16 bg-gray-700 rounded-md shrink-0"
                />
                <div>
                  <p className="text-gray-700 font-medium">{song.artist}</p>
                  <p className="text-sm text-gray-400 font-medium">
                    {song.title}
                  </p>

                  <div className="flex items-center gap-6 text-gray-400">
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{song.time}</span>
                    </div>
                    <Heart
                      size={16}
                      className="cursor-pointer hover:text-red-500"
                    />
                    <button className="text-lg font-bold">:</button>
                  </div>
                </div>
              </div>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default SongsList;
