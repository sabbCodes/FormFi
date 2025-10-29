import { FunctionComponent } from "react";
import { Typography, Box } from "@mui/material";
import HowItWorksCard from "./HowItWorksCard";

export type FrameComponentType = {
  className?: string;
};

const FrameComponent = ({ className = "" }: FrameComponentType) => {
  return (
    <section
      className={`self-stretch flex items-start justify-center !pt-0 !pb-0 !pl-[21px] !pr-5 box-border max-w-full text-center text-4xl text-[#000] font-['SF_Pro'] ${className}`}
    >
      <Box className="flex flex-col items-center gap-[72px] max-w-full mq800:gap-9 mq450:gap-[18px]">
        <Typography
          className="!m-0 self-stretch relative mq800:text-[29px] mq450:text-[22px]"
          variant="inherit"
          variantMapping={{ inherit: "h1" }}
          sx={{ fontWeight: "500" }}
        >
          How it works
        </Typography>
        <Box className="self-stretch flex items-center justify-center gap-[25px] max-w-full text-left text-lg text-[#fff] mq1350:flex-wrap">
          <Box className="h-[275px] w-[397px] rounded-2xl [background:linear-gradient(180deg,_#26314b,_#2f4780)] overflow-hidden shrink-0 flex items-start justify-center !pt-[68px] !pb-[67.2px] !pl-5 !pr-5 box-border max-w-full">
            <Box className="w-[195px] flex flex-col items-start gap-4">
              <img
                className="w-[58px] h-[54.8px] relative"
                alt=""
                src="/How-It-Works-Card-Icon.svg"
              />
              <Box className="self-stretch flex flex-col items-start gap-1.5">
                <div className="self-stretch relative font-semibold">
                  Connect to wallet
                </div>
                <div className="self-stretch relative text-xs font-light">
                  Blockchain ensures that your survey completions and payouts
                  can’t be altered.
                </div>
              </Box>
            </Box>
          </Box>
          <HowItWorksCard
            howItWorksCardIcon="/How-It-Works-Card-Icon1.svg"
            howItWorksCardTitle="Take Surveys"
            howItWorksCardDescription="Answer questions and share your opinons."
          />
          <HowItWorksCard
            howItWorksCardPadding="68px 20px 68px 22px"
            howItWorksCardIcon="/How-It-Works-Card-Icon2.svg"
            howItWorksCardIconWidth="54px"
            howItWorksCardIconMaxHeight="unset"
            howItWorksCardIconHeight="54px"
            howItWorksCardTitle="Earn Rewards"
            howItWorksCardDescription="Earn reward for each completed survey."
          />
        </Box>
      </Box>
    </section>
  );
};

export default FrameComponent as FunctionComponent<FrameComponentType>;
