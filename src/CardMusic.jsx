import React from "react";

const CardMusic = (props) => {
  const { title, thumbnail, artistName, releaseYear, year, musiclink, musicLink } = props;

  const imageUrl = thumbnail?.url || null;
  const mainTitle = artistName || title || "Untitled";
  const yearText = releaseYear || year || null;
  const linkUrl = musiclink || musicLink || null;

  return (
    <div className="w-full min-w-0 flex flex-col items-start">
      {/* ジャケット画像 */}
      <div className="w-full max-w-[120px] aspect-square bg-black flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={mainTitle}
            className="cover-img w-full h-full object-cover select-none"
          />
        ) : (
          <div className="text-xs text-text-gray">No Image</div>
        )}
      </div>

      {/* タイトル */}
      {linkUrl ? (
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="block max-w-full">
          <h2 className="mt-2 text-sm md:text-base font-semibold text-left hover-band break-words [overflow-wrap:anywhere]">
            {mainTitle}
          </h2>
        </a>
      ) : (
        <h2 className="mt-2 text-sm md:text-base font-semibold text-left break-words [overflow-wrap:anywhere]">
          {mainTitle}
        </h2>
      )}

      {/* 年数 */}
      {yearText && (
        <p className="text-xs md:text-sm text-year-yellow text-left">{yearText}</p>
      )}
    </div>
  );
};

export default CardMusic;
