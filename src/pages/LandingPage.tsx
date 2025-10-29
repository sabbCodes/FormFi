import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import Landing from "../components/Landing";
import Hero from "../components/Hero";
import FrameComponent from "../components/FrameComponent";
import FrameComponent1 from "../components/FrameComponent1";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <Box className="w-full relative bg-white overflow-hidden flex flex-col items-center leading-[normal] tracking-[normal] pt-[130px]">
      <Box className="w-full max-w-[1440px] flex flex-col items-end pb-[72px]! pl-0! pr-0! box-border gap-[72px] mq800:gap-9 mq450:gap-[18px]">
        <Landing />
        <Hero />
        <FrameComponent />
        <FrameComponent1 />
        <Footer />
      </Box>
    </Box>
  );
};

export default LandingPage as FunctionComponent;
