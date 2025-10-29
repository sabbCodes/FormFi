import { FunctionComponent } from "react";
import { Box } from "@mui/material";
import Landing from "../components/Landing";
import Hero from "../components/Hero";
import FrameComponent from "../components/FrameComponent";
import FrameComponent1 from "../components/FrameComponent1";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <Box className="w-full relative bg-[#fff] overflow-hidden flex flex-col items-end !pt-[60px] !pb-[72px] !pl-0 !pr-0 box-border gap-[72px] leading-[normal] tracking-[normal] mq800:gap-9 mq450:gap-[18px]">
      <Landing />
      <Hero />
      <FrameComponent />
      <FrameComponent1 />
      <Footer />
    </Box>
  );
};

export default LandingPage as FunctionComponent;
