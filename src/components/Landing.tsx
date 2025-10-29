import { FunctionComponent } from "react";
import { Box } from "@mui/material";

export type LandingType = {
  className?: string;
};

const Landing = ({ className = "" }: LandingType) => {
  return (
    <Box
      className={`w-full fixed top-0 left-0 right-0 z-100 bg-white pt-[40px] ${className}`}
    >
      <Box className="w-full max-w-[1440px] mx-auto">
        <Box className="flex items-start justify-end pt-0! pb-0! pl-[100px]! pr-[99px]! mq800:pl-[50px]! mq800:pr-[49px]! mq800:box-border! mq450:pl-5! mq450:pr-5! mq450:box-border!">
      <header className="h-[77px] flex-1 rounded-xl bg-[#f3f3f3] border-primary-color border-solid border-[0.5px] box-border flex items-center justify-between pt-[21px]! pb-[21px]! pl-[35px]! pr-[35px]! gap-5 max-w-full">
        <img
          className="w-[71px] relative max-h-full object-cover"
          alt="logo"
          src="/Group-17-21@2x.png"
        />
        <nav className="m-0! flex items-center gap-[21px] text-center text-base text-background-color font-['SF_Pro'] mq800:hidden">
          <Box className="flex items-center justify-center p-2.5!">
            <div className="relative">How it works</div>
          </Box>
          <Box className="flex items-center justify-center p-2.5!">
            <div className="relative">About</div>
          </Box>
          <Box className="flex items-center justify-center p-2.5!">
            <div className="relative">Blog</div>
          </Box>
        </nav>
        <Box className="flex items-center gap-9">
          <button className="cursor-pointer border-primary-color border-solid border-[0.5px] p-[9px] bg-transparent rounded flex items-center justify-center hover:bg-[rgba(51,140,255,0.09)] hover:border-[#338cff] hover:border-solid hover:hover:border-[0.5px] hover:box-border">
            <div className="relative text-base font-['SF_Pro'] text-primary-color text-center">
              Log in
            </div>
          </button>
          <button className="cursor-pointer [border:none] p-0! bg-transparent flex items-center">
            <button className="cursor-pointer [border:none] p-2.5! bg-primary-color rounded flex items-center justify-center hover:bg-[#338cff]">
              <div className="relative text-base font-['SF_Pro'] text-text-primary text-center">
                Sign up
              </div>
            </button>
          </button>
        </Box>
      </header>
        </Box>
      </Box>
    </Box>
  );
};

export default Landing as FunctionComponent<LandingType>;
