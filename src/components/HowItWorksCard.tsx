import { FunctionComponent, useMemo, type CSSProperties } from "react";
import { Box } from "@mui/material";

export type HowItWorksCardType = {
  className?: string;
  howItWorksCardIcon?: string;
  howItWorksCardTitle?: string;
  howItWorksCardDescription?: string;

  /** Style props */
  howItWorksCardPadding?: CSSProperties["padding"];
  howItWorksCardIconWidth?: CSSProperties["width"];
  howItWorksCardIconMaxHeight?: CSSProperties["maxHeight"];
  howItWorksCardIconHeight?: CSSProperties["height"];
};

const HowItWorksCard = ({
  className = "",
  howItWorksCardPadding,
  howItWorksCardIcon,
  howItWorksCardIconWidth,
  howItWorksCardIconMaxHeight,
  howItWorksCardIconHeight,
  howItWorksCardTitle,
  howItWorksCardDescription,
}: HowItWorksCardType) => {
  const howItWorksCardStyle: CSSProperties = useMemo(() => {
    return {
      padding: howItWorksCardPadding,
    };
  }, [howItWorksCardPadding]);

  const howItWorksCardIconStyle: CSSProperties = useMemo(() => {
    return {
      width: howItWorksCardIconWidth,
      maxHeight: howItWorksCardIconMaxHeight,
      height: howItWorksCardIconHeight,
    };
  }, [
    howItWorksCardIconWidth,
    howItWorksCardIconMaxHeight,
    howItWorksCardIconHeight,
  ]);

  return (
    <Box
      className={`h-[275px] w-[397px] rounded-2xl bg-[#f1f1f1] overflow-hidden shrink-0 flex items-start justify-center pt-[68px]! pb-[68px]! pl-5! pr-5! box-border max-w-full text-left text-lg text-background-color font-['SF_Pro'] ${className}`}
      style={howItWorksCardStyle}
    >
      <Box className="w-[195px] flex flex-col items-start gap-4">
        <img
          className="w-[43.5px] relative max-h-full"
          loading="lazy"
          alt=""
          src={howItWorksCardIcon}
          style={howItWorksCardIconStyle}
        />
        <Box className="self-stretch flex flex-col items-start">
          <Box className="self-stretch flex flex-col items-start gap-1.5">
            <div className="self-stretch relative font-semibold">
              {howItWorksCardTitle}
            </div>
            <div className="self-stretch relative text-xs font-light">
              {howItWorksCardDescription}
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default HowItWorksCard as FunctionComponent<HowItWorksCardType>;
