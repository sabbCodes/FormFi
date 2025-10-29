import { FunctionComponent } from "react";
import { Typography, Box } from "@mui/material";
import CommunityCard from "./CommunityCard";

export type FrameComponent1Type = {
  className?: string;
};

const FrameComponent1 = ({ className = "" }: FrameComponent1Type) => {
  return (
    <section
      className={`self-stretch flex items-start justify-center !pt-0 !pb-0 !pl-5 !pr-5 box-border max-w-full text-center text-4xl text-[#000] font-['SF_Pro'] ${className}`}
    >
      <Box className="flex flex-col items-center gap-9 max-w-full mq800:gap-[18px]">
        <Typography
          className="!m-0 self-stretch relative mq800:text-[29px] mq450:text-[22px]"
          variant="inherit"
          variantMapping={{ inherit: "h2" }}
          sx={{ fontWeight: "500" }}
        >
          Join Our Communities
        </Typography>
        <Box className="self-stretch flex items-center justify-center gap-6 max-w-full mq1125:flex-wrap">
          <CommunityCard
            communityCardTitle="FormFi Twitter"
            communityCardButton="Follow on X"
          />
          <CommunityCard
            communityCardPadding="63px 73px 65px 74px"
            communityCardTitle="FormFi Discord"
          />
        </Box>
      </Box>
    </section>
  );
};

export default FrameComponent1 as FunctionComponent<FrameComponent1Type>;
