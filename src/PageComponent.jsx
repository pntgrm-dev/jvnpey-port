import React from "react";
import { Helmet } from "react-helmet-async";
import { useLocation, useParams, useNavigate } from "react-router";
import Nav from "./Nav";

const PageComponent = ({ title, children }) => {
  const { id, category } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const isViewPage = location.pathname === "/view" || category === "view";
  const pageTitle = title ? `jvnpey | ${title} ` : "jvnpey";

  const handleBack = () => {
    if (category) {
      navigate(`/${category}`);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="page-content">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageTitle} />
      </Helmet>
      <div className="relative flex flex-col min-h-[calc(100dvh-2rem)] my-2">
      {/* <div className='text-left text-xxs my-2 border border-border-primary'>{title}</div> */}
      <div
        className="note/content content-frame relative flex flex-1 flex-row items-stretch gap-1 md:gap-2 mr-1 md:mr-2 py-2 md:py-4 bg-memo-bg"
        style={{
          backgroundAttachment: "scroll",
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
        className="relative shrink-0 self-stretch min-h-full -ml-[5px] w-[16px] bg-[length:16px_auto] overflow-visible bg-top bg-center md:-ml-[14px] md:w-[44px] md:bg-[length:44px_auto]"
        style={{
          backgroundImage: "url('/assets/note/notering_05.png')",
          // space から round に変更
          backgroundRepeat: "no-repeat round", 
        }}
      />


        {/* <div className="shrink-0 w-[50px] z-30 pl-2 sticky top-4 h-fit self-start">
          <Nav />
          <img className="w-full mt-[5px]" src="/assets/gif/Face1.gif" alt="" />
        </div> */}

        <div className="flex flex-1 min-w-0 w-full relative pr-1 md:pr-2">
            <div className="absolute top-0 right-2 md:right-4 z-0 pointer-events-none">
            <img
              className="w-[64px] md:w-[120px] opacity-80 md:opacity-100"
              src="/assets/gif/Bird.gif"
              alt=""
            />
          </div>
          <div className="absolute md:bottom-[-25px] md:right-[-16px] bottom-[-14px] right-[-6px] z-0 pointer-events-none">
            <img
              className="w-[56px] md:w-[120px]"
              src="/assets/gif/Dog.gif"
              alt=""
            />
          </div>
          {!id && !isViewPage && (
            <div className="absolute z-20 left-[12px] md:left-[180px] top-[0px] md:top-[30px] pointer-events-none">
              <img
                className="w-[180px] sm:w-[260px] md:w-[500px] mb-10"
                src="/assets/gif/Fly.gif"
                alt=""
              />
            </div>
          )}
          <div className="relative z-10 w-full max-w-full min-w-0 page-children overflow-x-visible">{children}</div>
        </div>
        {/* <button onClick={handleBack} className="text-xxs opacity-60 hover:underline bg-none border-none cursor-pointer p-0">Back</button> */}
      </div>

      {/* <div className="backbutton mt-8 border-border-primary ">
        <button onClick={handleBack} className="text-xxs opacity-60 hover:underline bg-none border-none cursor-pointer p-0">Back</button>
      </div> */}

      {/* {id && (
        <div className="backButton">
          <button onClick={handleBack} className="text-xxs opacity-60 hover:underline bg-none border-none cursor-pointer p-0">Back</button>
        </div>
      )} */}
      </div>
    </div>
  );
};

export default PageComponent;
